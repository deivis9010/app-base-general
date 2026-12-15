import { ORGANIZATION_ROLES, type OrganizationRole } from '@app/contracts/domain';

import type { RoleLabelResolver } from '../core/auth/role-labels';
import type { TranslationKey } from '../core/i18n/types';

/** Text of each organization role. A role without a text fails typecheck. */
const ORGANIZATION_ROLE_LABELS: Readonly<Record<OrganizationRole, TranslationKey>> = {
  [ORGANIZATION_ROLES.ADMIN]: 'roles.admin',
  [ORGANIZATION_ROLES.MEMBER]: 'roles.member',
};

const KNOWN_ORGANIZATION_ROLES: readonly string[] = Object.values(ORGANIZATION_ROLES);

function isOrganizationRole(role: string): role is OrganizationRole {
  return KNOWN_ORGANIZATION_ROLES.includes(role);
}

/**
 * Names the organization roles of this app (`ORGANIZATION_ROLES` of the domain contracts) for the
 * generic "my account" page. Any other value gets the page's generic text.
 */
export const appRoleLabel: RoleLabelResolver = (role) =>
  isOrganizationRole(role) ? ORGANIZATION_ROLE_LABELS[role] : undefined;
