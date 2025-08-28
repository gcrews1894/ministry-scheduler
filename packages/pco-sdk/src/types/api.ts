/**
 * Planning Center Online API response types
 * Based on JSON:API specification
 */

// Base JSON:API types
export interface JsonApiResource {
  id: string;
  type: string;
  attributes: Record<string, any>;
  relationships?: Record<string, JsonApiRelationship>;
  links?: Record<string, string>;
}

export interface JsonApiRelationship {
  data?: JsonApiResourceIdentifier | JsonApiResourceIdentifier[];
  links?: Record<string, string>;
}

export interface JsonApiResourceIdentifier {
  id: string;
  type: string;
}

export interface JsonApiResponse<T = JsonApiResource> {
  data: T | T[];
  included?: JsonApiResource[];
  meta?: Record<string, any>;
  links?: Record<string, string>;
}

// PCO Services specific types
export interface ServiceTeam extends JsonApiResource {
  type: 'ServiceTeam';
  attributes: {
    name: string;
    archived_at?: string;
    assigned_directly: boolean;
    created_at: string;
    updated_at: string;
    sequence: number;
  };
}

export interface Position extends JsonApiResource {
  type: 'Position';
  attributes: {
    name: string;
    created_at: string;
    updated_at: string;
  };
}

export interface Person extends JsonApiResource {
  type: 'Person';
  attributes: {
    first_name: string;
    last_name: string;
    name: string;
    email?: string;
    created_at: string;
    updated_at: string;
  };
}

export interface Plan extends JsonApiResource {
  type: 'Plan';
  attributes: {
    created_at: string;
    dates: string;
    last_time_at?: string;
    multi_day: boolean;
    planning_center_url: string;
    public_url?: string;
    rehearsal_time_at?: string;
    series_title?: string;
    service_time_at: string;
    short_dates: string;
    sort_date: string;
    title?: string;
    updated_at: string;
  };
}

export interface PlanTime extends JsonApiResource {
  type: 'PlanTime';
  attributes: {
    created_at: string;
    ends_at: string;
    name: string;
    starts_at: string;
    time_type: 'service' | 'rehearsal';
    updated_at: string;
  };
}

export interface Assignment extends JsonApiResource {
  type: 'Assignment';
  attributes: {
    created_at: string;
    name: string;
    status: 'confirmed' | 'declined' | 'not_responded';
    team_position_name?: string;
    updated_at: string;
  };
}

export interface Blockout extends JsonApiResource {
  type: 'Blockout';
  attributes: {
    created_at: string;
    description?: string;
    ends_at: string;
    group_identifier?: string;
    organization_name: string;
    reason: string;
    repeat_frequency: 'no_repeat' | 'weekly' | 'monthly';
    repeat_interval: number;
    repeat_period: 'weekly' | 'monthly';
    share: boolean;
    starts_at: string;
    time_zone: string;
    updated_at: string;
  };
}