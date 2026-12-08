export type Revision = { readonly kind: 'current' } | { readonly kind: 'earlier' };

export type CaseBrief = {
  readonly outcome: string;
  readonly summary: string;
  readonly source: string;
  readonly nextStep: string;
};

export function decodeRevision(value: unknown): Revision | undefined {
  if (value === 'current' || value === 'earlier') return { kind: value };
  return undefined;
}

export function caseBrief(revision: Revision): CaseBrief {
  if (revision.kind === 'earlier') {
    return {
      outcome: 'Superseded source',
      summary: 'The earlier certificate lists coverage through 15 January 2027.',
      source: 'CERT-021 · rev 01 · p. 1',
      nextStep: 'Use the current revision for the coverage review.',
    };
  }

  return {
    outcome: 'Evidence needed',
    summary: 'The current certificate lists coverage through 31 January 2027. The issuer’s renewal notice is pending.',
    source: 'CERT-021 · rev 02 · p. 1',
    nextStep: 'Request the issuer’s renewal notice.',
  };
}
