/**
 * Actual model usage for a step, run or task. Excludes pending budget reservations.
 * Zero indicates no usage. Null indicates unavailable data.
 */
export interface HarnessUsage {
    /**
     * Number of input tokens.
     */
    inputTokens: number | null;
    /**
     * Number of output tokens.
     */
    outputTokens: number | null;
    /**
     * Total cost in US dollars.
     */
    costUsd: number | null;
}
