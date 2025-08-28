/**
 * Scheduling engine interface for Ministry Scheduler
 * Implementation will be added in Phase 3
 */

import type { Problem, ScheduleResult, SchedulerOptions, SchedulingStrategy } from "../types/index.js";

export interface Scheduler {
  /**
   * Generate a schedule from the given problem constraints
   */
  generateSchedule(problem: Problem, options?: SchedulerOptions): ScheduleResult;

  /**
   * Validate a problem for scheduling feasibility
   */
  validateProblem(problem: Problem): { isValid: boolean; errors: string[] };

  /**
   * Get available scheduling strategies
   */
  getAvailableStrategies(): SchedulingStrategy[];
}

/**
 * Factory function to create scheduler instance
 * Implementation will be added in Phase 3
 */
export function createScheduler(strategy: SchedulingStrategy = "greedy"): Scheduler {
  throw new Error("Scheduler implementation not yet available - will be implemented in Phase 3");
}

// Re-export types for convenience
export type { Problem, ScheduleResult, SchedulerOptions, SchedulingStrategy } from "../types/index.js";