export function add(a: number, b: number): number {
  return a + b;
}
export function multiply(a: number, b: number): number {
  return a * b;
}
export async function fetchUser(id: string): Promise<{ id: string; name: string }> {
  // fake async for demo
  await new Promise((r) => setTimeout(r, 5));
  return { id, name: 'Test User' };
}
