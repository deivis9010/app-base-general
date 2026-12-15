/**
 * Domain contracts of the project built on this base (organization roles for now; the request and
 * response shapes of the domain modules as they start sharing them). This entry may import
 * `../core`, never the other way round.
 */
export { ORGANIZATION_ROLES } from './roles.js';
export type { AppMembership, OrganizationRole } from './roles.js';
