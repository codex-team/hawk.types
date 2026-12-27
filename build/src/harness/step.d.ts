import type { HarnessUsage } from './usage.ts';
import type { HarnessStopRequest } from './stop.ts';
/**
 * Reference to an immutable artifact produced by a step.
 */
export interface HarnessArtifactRef {
    /**
     * Unique artifact ID. Each new result gets a new ID.
     */
    id: string;
    /**
     * Type of the artifact.
     * @example 'plan'
     * @example 'patch'
     * @example 'verification_report'
     */
    kind: string;
    /**
     * ID of the step attempt that produced the artifact.
     */
    stepId: string;
}
/**
 * Sanitized input or output of a step as displayed in the admin panel.
 */
export interface HarnessStepData {
    /**
     * Optional description with credentials and sensitive event data removed.
     */
    summary?: string;
    /**
     * Artifacts passed to the agent or returned by this attempt.
     */
    artifacts?: HarnessArtifactRef[];
}
/**
 * One tool invocation, including requests blocked before execution.
 */
export interface HarnessToolCall {
    /**
     * Unique identifier of the invocation.
     */
    id: string;
    /**
     * Name of the requested tool.
     * @example 'read_file'
     */
    name: string;
    /**
     * Execution state or policy decision for this invocation.
     */
    status: 'running' | 'completed' | 'failed' | 'blocked' | 'stopped';
    /**
     * ID of the blocking rule, when supplied by Governance.
     */
    policyId?: string;
    /**
     * Short, redacted reason for a failed or blocked invocation.
     */
    reason?: string;
}
/**
 * One attempt at a workflow step. A retry creates a new step record.
 */
export interface HarnessStep {
    /**
     * Unique identifier of this attempt.
     */
    id: string;
    /**
     * Run that owns the step.
     */
    runId: string;
    /**
     * Position within the run, starting at one. Each retry gets a new position.
     */
    sequence: number;
    /**
     * Workflow stage name shared by all attempts at this step.
     * @example 'implement'
     */
    name: string;
    /**
     * Agent executing the step. Absent for stages handled directly by Harness.
     */
    agent?: string;
    /**
     * Attempt number within this stage, starting at one.
     */
    attempt: number;
    /**
     * Execution status of this attempt.
     */
    status: 'queued' | 'running' | 'completed' | 'failed' | 'stopping' | 'stopped';
    /**
     * Start time as a Unix timestamp in milliseconds.
     */
    startedAt?: number;
    /**
     * End time as a Unix timestamp in milliseconds. Absent until the step ends.
     */
    finishedAt?: number;
    /**
     * Input used by this attempt. Reference the selected plan or the exact patch under review.
     */
    input?: HarnessStepData;
    /**
     * Output of this attempt, including references to any plan, patch or verification report.
     */
    output?: HarnessStepData;
    /**
     * Model identifier when a single model was used for this attempt.
     */
    model?: string;
    /**
     * Tool invocations made during this attempt, in invocation order.
     */
    toolCalls: HarnessToolCall[];
    /**
     * Total usage of this attempt's model calls, including any failed calls.
     */
    usage: HarnessUsage;
    /**
     * Redacted reason for a failure to execute this attempt.
     */
    failureReason?: string;
    /**
     * Latest request to interrupt this step attempt.
     */
    stopRequest?: HarnessStopRequest;
}
