import type { UserResource } from '@clerk/types';
import { User } from '@core/entities/User';

/**
 * Mapper for converting between Clerk User and domain User
 * Follows Single Responsibility Principle
 */
export class ClerkUserMapper {
    /**
     * Convert Clerk User to domain User
     */
    static toDomain(clerkUser: UserResource): User {
        console.log('Mapping Clerk User:', clerkUser.id);
        console.log('Public Metadata:', JSON.stringify(clerkUser.publicMetadata, null, 2));

        const email = clerkUser.emailAddresses[0]?.emailAddress || '';
        const firstName = clerkUser.firstName || '';
        const lastName = clerkUser.lastName || '';
        const fullName = `${firstName} ${lastName}`.trim() || email.split('@')[0];

        return {
            id: clerkUser.id,
            email,
            name: fullName,
            avatar: clerkUser.imageUrl,
            createdAt: new Date(clerkUser.createdAt || Date.now()),
            updatedAt: new Date(clerkUser.updatedAt || Date.now()),
            // Clerk-specific fields
            clerkId: clerkUser.id,
            imageUrl: clerkUser.imageUrl,
            firstName: clerkUser.firstName || undefined,
            lastName: clerkUser.lastName || undefined,
            role: (clerkUser.publicMetadata?.role as 'admin' | 'seller') || undefined,
        };
    }

    /**
     * Check if Clerk user has valid email
     */
    static hasValidEmail(clerkUser: UserResource): boolean {
        return clerkUser.emailAddresses.length > 0 &&
            !!clerkUser.emailAddresses[0]?.emailAddress;
    }

    /**
     * Get primary email from Clerk user
     */
    static getPrimaryEmail(clerkUser: UserResource): string | null {
        return clerkUser.emailAddresses[0]?.emailAddress || null;
    }
}
