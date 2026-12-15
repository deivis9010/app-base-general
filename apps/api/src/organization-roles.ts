import { ORGANIZATION_ROLES } from '@app/contracts/domain';
import type { OrganizationRolesOptions } from './core/organizations/organizations.types';

/**
 * Composition: the core treats organization roles as opaque strings; the app registers the example
 * roles of the domain (`admin` administers). Shared by `AppModule` and the command-line entry
 * points, which live outside `core/` and so may import the domain contracts.
 */
export const ORGANIZATION_ROLES_OPTIONS: OrganizationRolesOptions = {
  roles: Object.values(ORGANIZATION_ROLES),
  adminRoles: [ORGANIZATION_ROLES.ADMIN],
};
