/**
 * Planning Center Online API client
 * Configured for JSON:API with rate limiting and retry logic
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export interface PcoClientConfig {
  clientId: string;
  clientSecret: string;
  baseURL?: string;
  timeout?: number;
  maxRetries?: number;
  retryDelay?: number;
}

export interface RateLimitInfo {
  limit: number;
  remaining: number;
  resetTime: Date;
}

export class PcoApiClient {
  private axiosInstance: AxiosInstance;
  private maxRetries: number;
  private retryDelay: number;

  constructor(config: PcoClientConfig) {
    this.maxRetries = config.maxRetries ?? 3;
    this.retryDelay = config.retryDelay ?? 1000;

    this.axiosInstance = axios.create({
      baseURL: config.baseURL ?? 'https://api.planningcenteronline.com',
      timeout: config.timeout ?? 10000,
      headers: {
        'Accept': 'application/vnd.api+json',
        'Content-Type': 'application/vnd.api+json',
        'Authorization': `Basic ${Buffer.from(`${config.clientId}:${config.clientSecret}`).toString('base64')}`
      }
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Response interceptor for rate limiting and error handling
    this.axiosInstance.interceptors.response.use(
      (response) => {
        // Extract rate limit info if available
        const rateLimitInfo = this.extractRateLimitInfo(response);
        if (rateLimitInfo && rateLimitInfo.remaining < 10) {
          console.warn(`PCO API rate limit low: ${rateLimitInfo.remaining} requests remaining`);
        }
        return response;
      },
      async (error) => {
        // Handle rate limiting (429) and server errors (5xx) with retry
        if (error.response?.status === 429 || (error.response?.status >= 500)) {
          return this.handleRetry(error);
        }
        return Promise.reject(error);
      }
    );
  }

  private extractRateLimitInfo(response: AxiosResponse): RateLimitInfo | null {
    const limit = response.headers['x-ratelimit-limit'];
    const remaining = response.headers['x-ratelimit-remaining'];
    const resetTime = response.headers['x-ratelimit-reset'];

    if (limit && remaining && resetTime) {
      return {
        limit: parseInt(limit, 10),
        remaining: parseInt(remaining, 10),
        resetTime: new Date(parseInt(resetTime, 10) * 1000)
      };
    }

    return null;
  }

  private async handleRetry(error: any): Promise<any> {
    const config = error.config;
    
    if (!config.retryCount) {
      config.retryCount = 0;
    }

    if (config.retryCount >= this.maxRetries) {
      return Promise.reject(error);
    }

    config.retryCount++;
    
    // Calculate backoff delay (exponential with jitter)
    const delay = this.retryDelay * Math.pow(2, config.retryCount - 1) + Math.random() * 1000;
    
    await new Promise(resolve => setTimeout(resolve, delay));
    
    return this.axiosInstance(config);
  }

  /**
   * Make a GET request to the PCO API
   */
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.get<T>(url, config);
    return response.data;
  }

  /**
   * Make a POST request to the PCO API
   */
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.post<T>(url, data, config);
    return response.data;
  }

  /**
   * Make a PATCH request to the PCO API
   */
  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.patch<T>(url, data, config);
    return response.data;
  }

  /**
   * Make a DELETE request to the PCO API
   */
  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.delete<T>(url, config);
    return response.data;
  }

  /**
   * Get the current rate limit status
   */
  getLastRateLimitInfo(): RateLimitInfo | null {
    // This would be populated from the last response
    // Implementation will track this in Phase 1
    return null;
  }
}