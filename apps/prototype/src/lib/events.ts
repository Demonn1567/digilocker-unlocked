// Tiny event bus. The app emits product events ("share.created", "doc.fetched"…); test mode
// listens to decide automatically when a task has succeeded.

export type AppEventName =
  | "share.created"
  | "share.revoked"
  | "share.restored"
  | "partner.revoked"
  | "doc.fetched"
  | "doc.fetchFailed"
  | "doc.pinned"
  | "doc.opened"
  | "id.copied"
  | "search.query"
  | "onboarding.completed"
  | "resolver.confirmed"
  | "screen.view"
  | "a11y.textScale"
  | "a11y.contrast"
  | "a11y.readAloud"
  | "a11y.largeView"
  | "doc.exported";

export interface AppEvent {
  name: AppEventName;
  at: number;
  data: Record<string, unknown>;
}

type Listener = (event: AppEvent) => void;

const listeners = new Set<Listener>();

export function emit(name: AppEventName, data: Record<string, unknown> = {}): void {
  const event: AppEvent = { name, at: Date.now(), data };
  for (const listener of listeners) {
    listener(event);
  }
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return function unsubscribe() {
    listeners.delete(listener);
  };
}
