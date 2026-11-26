export type Category = "identity" | "education" | "vehicle" | "finance" | "health" | "other";
export type Provenance = "issued" | "uploaded";
export type Lang = "en" | "hi";

export interface Localized {
  en: string;
  hi: string;
}

export interface DocField {
  key: string;
  label: Localized;
  value: string;
  // When set, the value is hidden by default and only shown on press-and-hold.
  masked?: string;
  // Fields the holder may hide when sharing (selective disclosure).
  shareable?: "always" | "optional";
}

export interface Doc {
  id: string;
  typeId: string;
  title: Localized;
  shortTitle: Localized;
  category: Category;
  provenance: Provenance;
  issuer: string;
  issuerShort: string;
  issuedOn: string;
  idLabel: Localized;
  idMasked: string;
  idFull: string;
  fields: DocField[];
  pinned: boolean;
  offline: boolean;
  isNew?: boolean;
  // Set when the holder confirmed a record whose name is written differently from Aadhaar.
  confirmedOn?: number;
}

export type RevealLevel = "masked" | "full";

export interface Share {
  id: string;
  code: string;
  docIds: string[];
  reveal: Record<string, RevealLevel>;
  hiddenFields: Record<string, string[]>;
  purpose: string;
  recipient: string;
  createdAt: number;
  expiresAt: number;
  views: number;
  revokedAt?: number;
  bundleId?: string;
  // True once the link is registered with the backend and can be opened on other devices.
  remote?: boolean;
}

export interface PartnerApp {
  id: string;
  name: string;
  purpose: Localized;
  docIds: string[];
  grantedAt: number;
  lastUsedAt: number;
  revokedAt?: number;
}

export interface Bundle {
  id: string;
  name: Localized;
  description: Localized;
  typeIds: string[];
  suggestedPurpose: string;
  suggestedExpiry: ExpiryKey;
}

export type ExpiryKey = "1h" | "24h" | "7d" | "30d";

export interface ActivityItem {
  id: string;
  at: number;
  kind: "share" | "view" | "revoke" | "fetch" | "partner" | "signin";
  text: Localized;
}

export interface Notice {
  id: string;
  at: number;
  title: Localized;
  body: Localized;
  docId?: string;
  read: boolean;
}

export interface Profile {
  id: string;
  name: string;
  firstName: string;
  nameHi: string;
  aadhaarName: string;
  dob: string;
  mobileMasked: string;
  mobile: string;
  state: string;
  institution: string;
  programme: Localized;
  apaarId: string;
  credits: { earned: number; target: number; bySemester: { label: string; credits: number }[] };
  docs: Doc[];
  shares: Share[];
  partners: PartnerApp[];
  notices: Notice[];
  activity: ActivityItem[];
}

export interface IssuerOption {
  id: string;
  name: string;
  short: string;
  hint: Localized;
}

export interface FieldSpec {
  key: string;
  label: Localized;
  hint: Localized;
  example: string;
  pattern: string;
  inputMode: "numeric" | "text";
  maxLength: number;
  error: Localized;
}

export interface CatalogueEntry {
  typeId: string;
  title: Localized;
  category: Category;
  synonyms: string[];
  issuers: IssuerOption[];
  fields: FieldSpec[];
}
