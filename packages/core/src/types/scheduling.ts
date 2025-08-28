/**
 * Scheduling-specific types for Ministry Scheduler
 */

import type { PersonId, PositionId, Problem, Slot } from "./domain.js";

export type Assignment = {
  person: PersonId;
  slot: Slot;
  confidence?: number; // 0-1 score for assignment quality
};

export type ScheduleResult = {
  assignments: Assignment[];
  unfilledSlots: Slot[];
  conflicts: string[]; // Human-readable conflict descriptions
  fairnessScore: number; // 0-1 overall fairness metric
};

export type SchedulerOptions = {
  maxBacktrackDepth?: number;
  prioritizeFairness?: boolean;
  allowPartialSolutions?: boolean;
};

export type SchedulingStrategy = "greedy" | "backtrack" | "hybrid";

export { Problem, Slot, PersonId, PositionId } from "./domain.js";