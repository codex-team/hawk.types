import type { HarnessUsage } from './usage.ts';
import type { HarnessStopRequest } from './stop.ts';
import type { HarnessStep } from './step.ts';
/**
 * Governance limits applied to a run.
 */
export interface HarnessRunLimits {
    /**
     * Token budget across all model attempts.
     */
    maxTokens: number;
    /**
     * Maximum number of model attempts admitted by Governance.
     */
    maxIterations: number;
    /**
     * Model cost budget in US dollars.
     */
    maxCostUsd: number;
    /**
     * Number of consecutive failed attempts that triggers the circuit breaker.
     */
    maxConsecutiveFailures: number;
}
/**
 * One execution of a workflow for a Harness task.
 */
export interface HarnessRun {
    /**
     * Unique identifier of this workflow execution.
     */
    id: string;
    /**
     * Parent task ID. All runs of the same task share this value.
     */
    taskId: string;
    /**
     * Current execution status of the run.
     */
    status: 'queued' | 'running' | 'waiting' | 'completed' | 'failed' | 'stopping' | 'stopped';
    /**
     * Current step attempt, or null when no step is active.
     */
    currentStep: Pick<HarnessStep, 'id' | 'name' | 'agent' | 'attempt'> | null;
    /**
     * Execution start as a Unix timestamp in milliseconds. Absent while queued.
     */
    startedAt?: number;
    /**
     * Execution end as a Unix timestamp in milliseconds. Absent until the run ends.
     */
    finishedAt?: number;
    /**
     * Effective limits, if available.
     */
    limits?: HarnessRunLimits;
    /**
     * Redacted reason for the run failure.
     */
    failureReason?: string;
    /**
     * Total usage across all step attempts in this run.
     */
    usage: HarnessUsage;
    /**
     * Latest request to interrupt this run and cancel its remaining steps.
     */
    stopRequest?: HarnessStopRequest;
}
