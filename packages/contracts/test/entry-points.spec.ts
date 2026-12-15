import { describe, expect, expectTypeOf, it } from 'vitest';

describe('package entry points', () => {
  it('loads the core entry point', async () => {
    const core = await import('../src/core/index.js');

    expect(core).toBeTypeOf('object');
    expectTypeOf(core).toBeObject();
  });

  it('loads the domain entry point', async () => {
    const domain = await import('../src/domain/index.js');

    expect(domain).toBeTypeOf('object');
    expectTypeOf(domain).toBeObject();
  });
});
