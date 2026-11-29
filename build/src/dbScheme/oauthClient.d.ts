import type { ObjectId } from 'bson';
/**
 * Permissions granted to token
 */
export type TokenPermissions = 'read' | 'write';
/**
 * Database representation of active to oauth client
 */
export interface OAuthClientDBScheme {
    /**
     * External client identifier
     */
    _id: ObjectId;
    /**
     * Token owner id
     */
    userId: string;
    /**
     * User agent id
     */
    clientId: string;
    /**
     * What client is allowed to do
     */
    permissions: TokenPermissions[];
    /**
     * Label set by user
     */
    label: string;
    /**
     * Unique JSON Web Token Identifier
     */
    jti: string;
    /**
     * Last time the client interacted with hawk api
     */
    lastUsedAt: Date | null;
    /**
     * Date and time when the grant was revoked
     */
    revokedAt: Date | null;
    /**
     * Usage count
     */
    requestCount: number;
    /**
     * Creation date
     */
    createdAt: Date;
}
