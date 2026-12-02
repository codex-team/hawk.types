import type { ObjectId } from 'bson';
/**
 * Permissions granted to token
 */
export type TokenPermissions = 'read' | 'write';
/**
 * Database representation of a user-authorized OAuth client grant.
 */
export interface OAuthClientDBScheme {
    /**
     * External client identifier
     */
    _id: ObjectId;
    /**
     * Token owner ID for the user who authorized this client.
     */
    userId: string;
    /**
     * OAuth client identifier.
     */
    clientId: string;
    /**
     * Hostname from the redirect URI used when the grant was authorized.
     */
    redirectHost?: string;
    /**
     * OAuth scopes granted to this client.
     */
    scopes?: string[];
    /**
     * What the granted client is allowed to do.
     */
    permissions?: TokenPermissions[];
    /**
     * User-defined grant label.
     */
    label?: string;
    /**
     * Current refresh-token identifier.
     */
    jti?: string;
    /**
     * Last time the granted client interacted with Hawk API.
     */
    lastUsedAt?: Date | null;
    /**
     * Date and time when the grant was revoked.
     */
    revokedAt?: Date | null;
    /**
     * Grant usage count.
     */
    requestCount?: number;
    /**
     * Creation date
     */
    createdAt: Date;
}
