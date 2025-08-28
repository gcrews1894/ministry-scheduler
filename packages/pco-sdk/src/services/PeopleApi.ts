/**
 * Planning Center People API client
 * Implementation will be added in Phase 1
 */

import type { PcoApiClient } from '../client.js';
import type { JsonApiResponse, Person, Blockout } from '../types/api.js';

export class PeopleApi {
  constructor(private client: PcoApiClient) {}

  /**
   * Get people from a specific list
   * Implementation will be added in Phase 1
   */
  async getPeopleFromList(listId: string): Promise<JsonApiResponse<Person[]>> {
    throw new Error('PeopleApi.getPeopleFromList() - Implementation will be added in Phase 1');
  }

  /**
   * Get people with a specific tag
   * Implementation will be added in Phase 1
   */
  async getPeopleWithTag(tagId: string): Promise<JsonApiResponse<Person[]>> {
    throw new Error('PeopleApi.getPeopleWithTag() - Implementation will be added in Phase 1');
  }

  /**
   * Get blockouts for a person within a date range
   * Implementation will be added in Phase 1
   */
  async getPersonBlockouts(personId: string, startDate: string, endDate: string): Promise<JsonApiResponse<Blockout[]>> {
    throw new Error('PeopleApi.getPersonBlockouts() - Implementation will be added in Phase 1');
  }

  /**
   * Get blockouts for multiple people within a date range
   * Implementation will be added in Phase 1
   */
  async getBlockoutsForPeople(personIds: string[], startDate: string, endDate: string): Promise<JsonApiResponse<Blockout[]>> {
    throw new Error('PeopleApi.getBlockoutsForPeople() - Implementation will be added in Phase 1');
  }
}