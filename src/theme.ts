export type Theme =
  | { readonly kind: 'system' }
  | { readonly kind: 'light' }
  | { readonly kind: 'dark' };

export const systemTheme: Theme = { kind: 'system' };

export function decodeTheme(value: unknown): Theme | undefined {
  if (value === 'system' || value === 'light' || value === 'dark') return { kind: value };
  return undefined;
}
