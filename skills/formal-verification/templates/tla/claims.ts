export interface ModelClaims {
  // An invariant that prints `<<"reached", member>>` the first time a state reaches each member; an `ASSUME` in the spec prints `<<"contract", size>>`
  contract?: string;
  findings: { isTemporal?: boolean; rule: string }[];
  holds: string[];
  mutants: { mutant: string; replace: string; rule: string }[];
  properties: string[];
}

export const claims = {} satisfies Record<string, ModelClaims>;
