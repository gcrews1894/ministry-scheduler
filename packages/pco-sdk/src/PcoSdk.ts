/**
 * Main PCO SDK class
 * Orchestrates all PCO API interactions
 */

import { PcoApiClient, PcoClientConfig } from './client.js';
import { ServicesApi } from './services/ServicesApi.js';
import { PeopleApi } from './services/PeopleApi.js';

export class PcoSdk {
  private client: PcoApiClient;
  public readonly services: ServicesApi;
  public readonly people: PeopleApi;

  constructor(config: PcoClientConfig) {
    this.client = new PcoApiClient(config);
    this.services = new ServicesApi(this.client);
    this.people = new PeopleApi(this.client);
  }

  /**
   * Test the connection to PCO API
   * Implementation will be added in Phase 1
   */
  async testConnection(): Promise<{ isConnected: boolean; organizationName?: string }> {
    throw new Error('PcoSdk.testConnection() - Implementation will be added in Phase 1');
  }

  /**
   * Get the current rate limit status
   */
  getRateLimitStatus() {
    return this.client.getLastRateLimitInfo();
  }
}

/**
 * Factory function to create PCO SDK instance
 */
export function createPcoSdk(config: PcoClientConfig): PcoSdk {
  return new PcoSdk(config);
}