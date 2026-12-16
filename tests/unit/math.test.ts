import { add, multiply, fetchUser } from '../../src/math';

describe('math utils', () => {
  it('adds numbers', () => {
    expect(add(2, 3)).toBe(5);
  });
  it('multiplies numbers', () => {
    expect(multiply(3, 4)).toBe(12);
  });
  it('fetchUser returns user', async () => {
    const u = await fetchUser('42');
    expect(u).toEqual({ id: '42', name: 'Test User' });
  });
});
