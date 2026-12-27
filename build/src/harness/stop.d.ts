/**
 * Request to stop a task, run or step.
 */
export interface HarnessStopInput {
    /**
     * Type of the entity to stop.
     */
    targetType: 'task' | 'run' | 'step';
    /**
     * ID of the entity to stop.
     */
    targetId: string;
    /**
     * Optional reason for stopping execution.
     */
    reason?: string;
}
/**
 * Information about a stop request.
 */
export interface HarnessStopRequest extends HarnessStopInput {
    /**
     * ID of the user who requested the stop.
     */
    requestedBy: string;
    /**
     * Request time as a Unix timestamp in milliseconds.
     */
    requestedAt: number;
}
