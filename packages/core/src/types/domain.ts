/**
 * Core domain types for Ministry Scheduler
 * Based on ARCHITECTURE.md specifications
 */

export type PersonId = string;
export type PositionId = string;

export type Constraint =
  | { type: "pairwise_exclusion"; a: PersonId; b: PersonId }
  | { type: "max_per_period"; person: PersonId; count: number; period: "year" | "quarter" | "month" }
  | { type: "min_weeks_between"; person: PersonId; weeks: number }
  | { type: "max_per_month"; person: PersonId; count: number }
  | { type: "availability"; person: PersonId; includeDates?: string[]; excludeDates?: string[] };

export type HistoryRecord = { 
  person: PersonId; 
  date: string; 
  positionId: PositionId; 
};

export type Slot = { 
  date: string; 
  timeId: string; 
  positionId: PositionId; 
  need: number; 
};

export type Problem = {
  dates: string[];  // "YYYY-MM-DD" format
  slots: Slot[];
  people: { id: PersonId; positionIds: PositionId[] }[];
  constraints: Constraint[];
  history: HistoryRecord[];
};