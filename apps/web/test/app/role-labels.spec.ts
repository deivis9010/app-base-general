import { ORGANIZATION_ROLES } from '@app/contracts/domain';
import { describe, expect, it } from 'vitest';

import { appRoleLabel } from '../../src/app/role-labels';

describe('appRoleLabel', () => {
  it.each([
    [ORGANIZATION_ROLES.ADMIN, 'roles.admin'],
    [ORGANIZATION_ROLES.MEMBER, 'roles.member'],
  ])('names the organization role %s', (role, key) => {
    const label = appRoleLabel(role);

    expect(label).toBe(key);
  });

  it.each(['owner', 'superAdmin', '', 'toString'])('does not name %j, which is not an organization role', (role) => {
    const label = appRoleLabel(role);

    expect(label).toBeUndefined();
  });
});
