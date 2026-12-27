import type { HarnessUsage } from './usage.ts';
import type { HarnessStopRequest } from './stop.ts';
/**
 * Task summary shared by Harness, the API and the internal admin panel.
 */
export interface HarnessTask {
    /**
     * Unique task ID assigned by Harness and serialized as a string.
     */
    id: string;
    /**
     * Hawk project that owns the event.
     */
    projectId: string;
    /**
     * ID of the original grouped Hawk event, distinct from its grouping hash.
     */
    eventId: string;
    /**
     * Event title displayed in the task list.
     */
    eventTitle: string;
    /**
     * User or service that submitted the task.
     */
    initiatedBy: {
        /**
         * Whether a user or a service initiated the task.
         */
        type: 'user' | 'service';
        /**
         * User ID or service name.
         */
        id: string;
    };
    /**
     * Overall task state, independent of the last run's outcome.
     */
    status: 'pending' | 'running' | 'waiting' | 'completed' | 'failed' | 'stopping' | 'stopped';
    /**
     * Task creation time as a Unix timestamp in milliseconds.
     */
    createdAt: number;
    /**
     * Total usage across all runs, including failed and stopped runs.
     */
    usage: HarnessUsage;
    /**
     * Latest request to stop all runs and prevent new runs for this task.
     */
    stopRequest?: HarnessStopRequest;
}
