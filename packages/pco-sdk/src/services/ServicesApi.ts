/**
 * Planning Center Services API client
 * Implementation will be added in Phase 1
 */

import type { PcoApiClient } from '../client.js';
import type { 
  JsonApiResponse, 
  ServiceTeam, 
  Position, 
  Person, 
  Plan, 
  PlanTime, 
  Assignment 
} from '../types/api.js';

export class ServicesApi {
  constructor(private client: PcoApiClient) {}

  /**
   * Get all service teams for the organization
   * Implementation will be added in Phase 1
   */
  async getTeams(): Promise<JsonApiResponse<ServiceTeam[]>> {
    throw new Error('ServicesApi.getTeams() - Implementation will be added in Phase 1');
  }

  /**
   * Get positions for a specific service team
   * Implementation will be added in Phase 1
   */
  async getTeamPositions(teamId: string): Promise<JsonApiResponse<Position[]>> {
    throw new Error('ServicesApi.getTeamPositions() - Implementation will be added in Phase 1');
  }

  /**
   * Get people assigned to a service team
   * Implementation will be added in Phase 1
   */
  async getTeamMembers(teamId: string): Promise<JsonApiResponse<Person[]>> {
    throw new Error('ServicesApi.getTeamMembers() - Implementation will be added in Phase 1');
  }

  /**
   * Get plans within a date range
   * Implementation will be added in Phase 1
   */
  async getPlans(startDate: string, endDate: string): Promise<JsonApiResponse<Plan[]>> {
    throw new Error('ServicesApi.getPlans() - Implementation will be added in Phase 1');
  }

  /**
   * Get plan times for a specific plan
   * Implementation will be added in Phase 1
   */
  async getPlanTimes(planId: string): Promise<JsonApiResponse<PlanTime[]>> {
    throw new Error('ServicesApi.getPlanTimes() - Implementation will be added in Phase 1');
  }

  /**
   * Get assignments for a plan time
   * Implementation will be added in Phase 1
   */
  async getPlanTimeAssignments(planId: string, planTimeId: string): Promise<JsonApiResponse<Assignment[]>> {
    throw new Error('ServicesApi.getPlanTimeAssignments() - Implementation will be added in Phase 1');
  }

  /**
   * Create assignments for a plan time
   * Implementation will be added in Phase 1
   */
  async createAssignments(planId: string, planTimeId: string, assignments: Partial<Assignment>[]): Promise<JsonApiResponse<Assignment[]>> {
    throw new Error('ServicesApi.createAssignments() - Implementation will be added in Phase 1');
  }
}