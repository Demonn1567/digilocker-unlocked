import { create } from "zustand";
import { profiles, classTwelveForAnanya, type ProfileKey } from "@/data/profiles";
import type { Doc, ExpiryKey, Lang, PartnerApp, Profile, RevealLevel, Share } from "@/data/types";
import { emit } from "@/lib/events";
import { backendEnabled, createRemoteShare, fetchMyShares, setRemoteRevoked } from "@/lib/backend";

export type SessionStage = "fresh" | "otp" | "pin" | "biometric" | "discovery" | "ready";
export type ThemeChoice = "system" | "light" | "dark";
// Reading comfort (older users, low vision): scales every type token, like iOS Dynamic Type.
export type TextScale = "default" | "large" | "larger" | "largest";
export const TEXT_SCALES: Record<TextScale, number> = { default: 1, large: 1.15, larger: 1.3, largest: 1.5 };

export interface NewShareInput {
  docIds: string[];
  reveal: Record<string, RevealLevel>;
  hiddenFields: Record<string, string[]>;
  purpose: string;
  recipient: string;
  expiry: ExpiryKey;
  bundleId?: string;
}

interface AppState {
  profileKey: ProfileKey;
  profile: Profile;
  lang: Lang;
  theme: ThemeChoice;
  textScale: TextScale;
  highContrast: boolean;
  stage: SessionStage;
  locked: boolean;
  online: boolean;
  biometric: boolean;
  pinSet: boolean;
  fetchAttempts: number;
  setLang: (lang: Lang) => void;
  setTheme: (theme: ThemeChoice) => void;
  setTextScale: (scale: TextScale) => void;
  setHighContrast: (on: boolean) => void;
  setStage: (stage: SessionStage) => void;
  setOnline: (online: boolean) => void;
  setBiometric: (on: boolean) => void;
  setPinSet: (on: boolean) => void;
  lock: () => void;
  unlock: () => void;
  togglePin: (docId: string) => void;
  toggleOffline: (docId: string) => void;
  createShare: (input: NewShareInput) => Share;
  revokeShare: (shareId: string) => void;
  restoreShare: (shareId: string) => void;
  revokePartner: (partnerId: string) => void;
  restorePartner: (partnerId: string) => void;
  addFetchedDoc: (typeId: string, confirmed?: boolean) => Doc;
  recordFetchAttempt: () => number;
  markNoticesRead: () => void;
  syncRemoteShares: () => Promise<void>;
  reset: (profileKey?: ProfileKey, stage?: SessionStage) => void;
}

const EXPIRY_HOURS: Record<ExpiryKey, number> = { "1h": 1, "24h": 24, "7d": 24 * 7, "30d": 24 * 30 };

// Shares the user created on this device survive reloads (seed shares are rebuilt fresh).
function savedShares(key: ProfileKey): Share[] {
  try {
    const raw = localStorage.getItem(`dlu.shares.${key}`);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Share[]) : [];
  } catch {
    return [];
  }
}

function persistShares(key: ProfileKey, shares: Share[]) {
  try {
    const own = shares.filter(function created(s) {
      return s.id.startsWith("s-") && /^s-\d+$/.test(s.id);
    });
    localStorage.setItem(`dlu.shares.${key}`, JSON.stringify(own.slice(0, 30)));
  } catch {
    // Storage blocked: shares still work for this session.
  }
}

function cloneProfile(key: ProfileKey): Profile {
  const profile = structuredClone(profiles[key]);
  profile.shares = [...savedShares(key), ...profile.shares];
  return profile;
}

function randomCode(): string {
  const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 8; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
    if (i === 3) code += "-";
  }
  return code;
}

function replaceShare(shares: Share[], id: string, patch: Partial<Share>): Share[] {
  const next: Share[] = [];
  for (const share of shares) {
    next.push(share.id === id ? { ...share, ...patch } : share);
  }
  return next;
}

function replacePartner(partners: PartnerApp[], id: string, patch: Partial<PartnerApp>): PartnerApp[] {
  const next: PartnerApp[] = [];
  for (const partner of partners) {
    next.push(partner.id === id ? { ...partner, ...patch } : partner);
  }
  return next;
}

function replaceDoc(docs: Doc[], id: string, patch: Partial<Doc>): Doc[] {
  const next: Doc[] = [];
  for (const doc of docs) {
    next.push(doc.id === id ? { ...doc, ...patch } : doc);
  }
  return next;
}

function readInitialTheme(): ThemeChoice {
  try {
    const saved = localStorage.getItem("dlu.theme");
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

function readInitialTextScale(): TextScale {
  try {
    const saved = localStorage.getItem("dlu.textScale");
    return saved === "large" || saved === "larger" || saved === "largest" ? saved : "default";
  } catch {
    return "default";
  }
}

function readInitialContrast(): boolean {
  try {
    return localStorage.getItem("dlu.contrast") === "high";
  } catch {
    return false;
  }
}

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode); the choice still applies for this session.
  }
}

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem("dlu.lang");
    return saved === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

export const useApp = create<AppState>(function createAppStore(set, get) {
  function updateProfile(patch: Partial<Profile>) {
    set({ profile: { ...get().profile, ...patch } });
    if (patch.shares) persistShares(get().profileKey, patch.shares);
  }

  return {
    profileKey: "ananya",
    profile: cloneProfile("ananya"),
    lang: readInitialLang(),
    theme: readInitialTheme(),
    textScale: readInitialTextScale(),
    highContrast: readInitialContrast(),
    stage: "ready",
    locked: false,
    online: true,
    biometric: true,
    pinSet: true,
    fetchAttempts: 0,

    setLang(lang) {
      try {
        localStorage.setItem("dlu.lang", lang);
      } catch {
        // Storage can be unavailable (private mode); the choice still applies for this session.
      }
      set({ lang });
    },
    setTheme(theme) {
      try {
        localStorage.setItem("dlu.theme", theme);
      } catch {
        // Storage can be unavailable; the choice still applies for this session.
      }
      set({ theme });
    },
    setTextScale(textScale) {
      remember("dlu.textScale", textScale);
      set({ textScale });
      emit("a11y.textScale", { textScale });
    },
    setHighContrast(on) {
      remember("dlu.contrast", on ? "high" : "normal");
      set({ highContrast: on });
      emit("a11y.contrast", { on });
    },
    setStage(stage) {
      set({ stage });
      if (stage === "ready") emit("onboarding.completed");
    },
    setOnline(online) {
      set({ online });
    },
    setBiometric(on) {
      set({ biometric: on });
    },
    setPinSet(on) {
      set({ pinSet: on });
    },
    lock() {
      set({ locked: true });
    },
    unlock() {
      set({ locked: false });
    },
    togglePin(docId) {
      const doc = get().profile.docs.find(function byId(d) {
        return d.id === docId;
      });
      if (!doc) return;
      updateProfile({ docs: replaceDoc(get().profile.docs, docId, { pinned: !doc.pinned }) });
      emit("doc.pinned", { docId, pinned: !doc.pinned });
    },
    toggleOffline(docId) {
      const doc = get().profile.docs.find(function byId(d) {
        return d.id === docId;
      });
      if (!doc) return;
      updateProfile({ docs: replaceDoc(get().profile.docs, docId, { offline: !doc.offline }) });
    },
    createShare(input) {
      const now = Date.now();
      const share: Share = {
        id: `s-${now}`,
        code: randomCode(),
        docIds: input.docIds,
        reveal: input.reveal,
        hiddenFields: input.hiddenFields,
        purpose: input.purpose,
        recipient: input.recipient,
        createdAt: now,
        expiresAt: now + EXPIRY_HOURS[input.expiry] * 3600 * 1000,
        views: 0,
        bundleId: input.bundleId,
      };
      updateProfile({ shares: [share, ...get().profile.shares] });
      if (backendEnabled()) {
        const profileId = get().profile.id;
        void createRemoteShare({ code: share.code, purpose: share.purpose, recipient: input.recipient, expiresAt: share.expiresAt, payload: { profile: profileId, docIds: share.docIds, reveal: share.reveal, hidden: share.hiddenFields } }).then(function mark(ok) {
          if (ok) updateProfile({ shares: replaceShare(get().profile.shares, share.id, { remote: true }) });
        });
      }
      emit("share.created", { shareId: share.id, docIds: input.docIds, expiry: input.expiry, purpose: input.purpose, reveal: input.reveal, bundleId: input.bundleId });
      return share;
    },
    revokeShare(shareId) {
      updateProfile({ shares: replaceShare(get().profile.shares, shareId, { revokedAt: Date.now() }) });
      const target = get().profile.shares.find(function byId(x) {
        return x.id === shareId;
      });
      if (target?.remote) void setRemoteRevoked(target.code, true);
      emit("share.revoked", { shareId });
    },
    restoreShare(shareId) {
      updateProfile({ shares: replaceShare(get().profile.shares, shareId, { revokedAt: undefined }) });
      const target = get().profile.shares.find(function byId(x) {
        return x.id === shareId;
      });
      if (target?.remote) void setRemoteRevoked(target.code, false);
      emit("share.restored", { shareId });
    },
    revokePartner(partnerId) {
      updateProfile({ partners: replacePartner(get().profile.partners, partnerId, { revokedAt: Date.now() }) });
      emit("partner.revoked", { partnerId });
    },
    restorePartner(partnerId) {
      updateProfile({ partners: replacePartner(get().profile.partners, partnerId, { revokedAt: undefined }) });
    },
    addFetchedDoc(typeId, confirmed = false) {
      const base = classTwelveForAnanya;
      const profile = get().profile;
      const doc: Doc =
        profile.id === "ananya"
          ? { ...base }
          : {
              ...base,
              issuer: "Bihar School Examination Board",
              issuerShort: "BSEB",
              idMasked: "8•••• / •••52",
              idFull: "81022 / 26052",
              fields: [
                { key: "name", label: { en: "Name on record", hi: "रिकॉर्ड में नाम" }, value: "PRIYANSHU KUMAR YADAV", shareable: "always" },
                { key: "year", label: { en: "Year of passing", hi: "उत्तीर्ण वर्ष" }, value: "2026", shareable: "always" },
              ],
            };
      if (confirmed) doc.confirmedOn = Date.now();
      const exists = profile.docs.some(function sameType(d) {
        return d.typeId === typeId;
      });
      if (!exists) {
        updateProfile({ docs: [doc, ...profile.docs] });
      }
      emit("doc.fetched", { typeId, docId: doc.id });
      return doc;
    },
    recordFetchAttempt() {
      const next = get().fetchAttempts + 1;
      set({ fetchAttempts: next });
      return next;
    },
    markNoticesRead() {
      const notices = [];
      for (const notice of get().profile.notices) {
        notices.push({ ...notice, read: true });
      }
      updateProfile({ notices });
    },
    async syncRemoteShares() {
      const rows = await fetchMyShares();
      if (rows.length === 0) return;
      const shares = get().profile.shares.map(function merge(share) {
        const row = rows.find(function byCode(r) {
          return r.code === share.code;
        });
        if (!row) return share;
        return { ...share, remote: true, views: row.views, revokedAt: row.revoked_at ? Date.parse(row.revoked_at) : undefined };
      });
      updateProfile({ shares });
    },
    reset(profileKey = get().profileKey, stage = "ready") {
      set({ profileKey, profile: cloneProfile(profileKey), stage, locked: false, online: true, fetchAttempts: 0 });
    },
  };
});

export function useDoc(docId: string | undefined): Doc | undefined {
  return useApp(function selectDoc(state) {
    return state.profile.docs.find(function byId(d) {
      return d.id === docId;
    });
  });
}
