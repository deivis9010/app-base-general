import { describe, expect, expectTypeOf, it } from 'vitest';
import { PLATFORM_ROLES, type Membership, type PlatformRole } from '../../src/core/index.js';
import { ORGANIZATION_ROLES, type AppMembership, type OrganizationRole } from '../../src/domain/index.js';

const ROLE_FORMAT = /^[a-z][a-zA-Z0-9]*$/;

describe('ORGANIZATION_ROLES', () => {
  it('has the example organization roles', () => {
    expect(ORGANIZATION_ROLES).toEqual({ ADMIN: 'admin', MEMBER: 'member' });
  });

  it('only has camelCase values', () => {
    const values = Object.values(ORGANIZATION_ROLES);

    for (const value of values) {
      expect(value).toMatch(ROLE_FORMAT);
    }
  });

  it('does not repeat a platform role', () => {
    const platformValues: readonly string[] = Object.values(PLATFORM_ROLES);

    const repeated = Object.values(ORGANIZATION_ROLES).filter((value) => platformValues.includes(value));

    expect(repeated).toEqual([]);
  });

  it('types OrganizationRole as the union of the role values', () => {
    expectTypeOf<OrganizationRole>().toEqualTypeOf<'admin' | 'member'>();
  });

  it('shares no role value with the platform roles at type level', () => {
    expectTypeOf<Extract<PlatformRole, OrganizationRole>>().toBeNever();
  });

  it('types a membership with the organization roles', () => {
    expectTypeOf<Membership<OrganizationRole>['role']>().toEqualTypeOf<'admin' | 'member'>();
    expectTypeOf<AppMembership>().toEqualTypeOf<Membership<OrganizationRole>>();
  });
});
