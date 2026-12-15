import type { Membership } from '../core/index.js';

/**
 * Example roles an account can hold inside an organization. Replace them with the roles of your
 * domain. Stable camelCase values: they are stored with the membership, so a value is never
 * renamed once released.
 */
export const ORGANIZATION_ROLES = {
  ADMIN: 'admin',
  MEMBER: 'member',
} as const;

export type OrganizationRole = (typeof ORGANIZATION_ROLES)[keyof typeof ORGANIZATION_ROLES];

/** A role held by an account inside one organization. */
export type AppMembership = Membership<OrganizationRole>;
