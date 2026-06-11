export const TENURE_RULES: Record<string, { min: number; max: number }> = {
  Buyer: { min: 3, max: 25 },
  "Builder (Construction)": { min: 4, max: 25 },
  "Builder (Land Purchase & Construction)": { min: 4, max: 25 },
  Renovation: { min: 2, max: 15 },
  Replacement: { min: 3, max: 25 },
};

export const FINANCING_AMOUNT_RULES: Record<
  string,
  { min: number; max: number }
> = {
  Buyer: { min: 1_000_000, max: 100_000_000 },
  "Builder (Construction)": { min: 1_000_000, max: 100_000_000 },
  "Builder (Land Purchase & Construction)": {
    min: 1_000_000,
    max: 100_000_000,
  },
  Renovation: { min: 300_000, max: 20_000_000 },
  Replacement: { min: 500_000, max: 100_000_000 },
};

export const SECONDARY_CONFIG = {
  TAKAFUL_RATE: 0.00298,

  // EASY HOME
  EASY_HOME_SALARIED_RATE: 0.03,
  EASY_HOME_BUSINESS_RATE: 0.04,

  // ROSHAN APNA GHAR
  RAG_NON_LIEN_VARIABLE_RATE: 0.015,
  RAG_LIEN_VARIABLE_RATE: 0,

  RAG_NON_LIEN_RE_PRICING_VARIABLE_RATE: 0.015,
  RAG_LIEN_RE_PRICING_VARIABLE_RATE: 0,

  RAG_FIXED_RATE_YEARS: 5,
  RAG_NON_LIEN_INITIAL_FIXED_RATE: 0.015,
  RAG_LIEN_INITIAL_FIXED_RATE: 0,

  RAG_NON_LIEN_RE_PRICING_FIXED_RATE_PKRV: 0.015,
  RAG_NON_LIEN_RE_PRICING_FIXED_RATE_KIBOR: 0.015,
  RAG_LIEN_RE_PRICING_FIXED_RATE_PKRV: 0,
  RAG_LIEN_RE_PRICING_FIXED_RATE_KIBOR: 0,

  // MERA GHAR MERA ASHIANA
  MGMA_FIXED_RATE_YEARS: 10,
  MGMA_TIER_1_RATE_INITIAL: 0.05,
  MGMA_TIER_1_RATE_VARIABLE: 0.03,
  MGMA_TIER_2_RATE_INITIAL: 0.08,
  MGMA_TIER_2_RATE_VARIABLE: 0.03,
};

