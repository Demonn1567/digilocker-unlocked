// Prototype backend (Supabase). Everything degrades gracefully: with no URL/key configured, or
// offline, the prototype keeps working locally exactly as before.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let client: SupabaseClient | null = null;
let session: Promise<boolean> | null = null;

export function backendEnabled(): boolean {
  return Boolean(URL_ && KEY);
}

export function getClient(): SupabaseClient | null {
  if (!backendEnabled()) return null;
  if (!client) client = createClient(URL_ as string, KEY as string, { auth: { persistSession: true, storageKey: "dlu.auth" } });
  return client;
}

// Each device gets an anonymous account so it "owns" the links it creates (for take-back).
export function ensureSession(): Promise<boolean> {
  const c = getClient();
  if (!c) return Promise.resolve(false);
  if (!session) {
    session = c.auth.getSession().then(async function check({ data }) {
      if (data.session) return true;
      const { error } = await c.auth.signInAnonymously();
      return !error;
    });
  }
  return session;
}

// Public, shareable origin of the prototype (works for GitHub Pages and local dev).
// Links and QR codes must work on another phone, so on a local machine they point at the public site.
function appBase(): string {
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
  const publicUrl = import.meta.env.VITE_PUBLIC_APP_URL as string | undefined;
  if (local && publicUrl) return publicUrl.endsWith("/") ? publicUrl : `${publicUrl}/`;
  return `${window.location.origin}${import.meta.env.BASE_URL}`;
}

export function appUrl(path: string): string {
  return `${appBase()}${path.replace(/^\//, "")}`;
}

export interface SharePayload {
  profile: string;
  docIds: string[];
  reveal: Record<string, string>;
  hidden: Record<string, string[]>;
}

export async function createRemoteShare(input: { code: string; purpose: string; recipient: string; expiresAt: number; payload: SharePayload }): Promise<boolean> {
  const c = getClient();
  if (!c || !(await ensureSession())) return false;
  const { error } = await c.rpc("create_share", { p_code: input.code, p_purpose: input.purpose, p_recipient: input.recipient, p_expires_at: new Date(input.expiresAt).toISOString(), p_payload: input.payload });
  return !error;
}

export async function setRemoteRevoked(code: string, revoked: boolean): Promise<boolean> {
  const c = getClient();
  if (!c || !(await ensureSession())) return false;
  const { error } = await c.rpc("set_share_revoked", { p_code: code, p_revoked: revoked });
  return !error;
}

export interface RemoteShareRow {
  code: string;
  views: number;
  revoked_at: string | null;
  expires_at: string;
}

export async function fetchMyShares(): Promise<RemoteShareRow[]> {
  const c = getClient();
  if (!c || !(await ensureSession())) return [];
  const { data, error } = await c.from("shares").select("code, views, revoked_at, expires_at");
  return error || !data ? [] : (data as RemoteShareRow[]);
}

export type OpenResult =
  | { status: "ok"; purpose: string; recipient: string | null; created_at: string; expires_at: string; views: number; payload: SharePayload }
  | { status: "revoked"; purpose: string; revoked_at: string }
  | { status: "expired"; purpose: string; expires_at: string }
  | { status: "not_found" }
  | { status: "unavailable" };

export async function openShare(code: string): Promise<OpenResult> {
  const c = getClient();
  if (!c) return { status: "unavailable" };
  const { data, error } = await c.rpc("open_share", { p_code: code });
  if (error || !data) return { status: "unavailable" };
  return data as OpenResult;
}

export async function shareStatus(code: string): Promise<string> {
  const c = getClient();
  if (!c) return "unavailable";
  const { data, error } = await c.rpc("share_status", { p_code: code });
  if (error || !data) return "unavailable";
  return (data as { status: string }).status;
}

export async function submitSession(id: string, round: string, participant: string, payload: unknown): Promise<boolean> {
  const c = getClient();
  if (!c) return false;
  const { error } = await c.rpc("submit_session", { p_id: id, p_round: round, p_participant: participant, p_payload: payload });
  return !error;
}

export async function teamSessions(passcode: string): Promise<unknown[] | null> {
  const c = getClient();
  if (!c) return null;
  const { data, error } = await c.rpc("team_sessions", { p_passcode: passcode });
  if (error || !Array.isArray(data)) return null;
  return data;
}

// Short display form of a share link, e.g. "…github.io/…/s/H7SN-VV7E".
export function shortLink(code: string): string {
  return `${new URL(appBase()).host}/…/s/${code}`;
}

export interface JoinResult {
  position: number;
  existing: boolean;
  founding: boolean;
}

export async function joinBeta(input: { name: string; email: string; college: string; year: string; frustration: string; utm: Record<string, string> }): Promise<JoinResult | null> {
  const c = getClient();
  if (!c) return null;
  const { data, error } = await c.rpc("join_beta", { p_name: input.name, p_email: input.email, p_college: input.college, p_year: input.year, p_frustration: input.frustration, p_utm: input.utm });
  if (error || !data) return null;
  return data as JoinResult;
}

export async function betaCount(): Promise<number | null> {
  const c = getClient();
  if (!c) return null;
  const { data, error } = await c.rpc("beta_count");
  return error || typeof data !== "number" ? null : data;
}

export async function shareViews(code: string): Promise<{ views: number; revoked: boolean } | null> {
  const c = getClient();
  if (!c || !(await ensureSession())) return null;
  const { data, error } = await c.from("shares").select("views, revoked_at").eq("code", code).maybeSingle();
  if (error || !data) return null;
  return { views: (data as { views: number }).views, revoked: Boolean((data as { revoked_at: string | null }).revoked_at) };
}
