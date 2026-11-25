import { lazy, Suspense, type ComponentType, type ReactNode } from "react";

// Heavy, non-core routes (wireframes + React Flow, test tooling, design system, desktop) load on
// demand so the phone app starts fast on a tester's phone.
function Fallback() {
  return <div aria-busy="true" className="min-h-dvh bg-paper" />;
}

export function deferred<P extends object>(loader: () => Promise<unknown>) {
  const Component = lazy(loader as () => Promise<{ default: ComponentType<P> }>);
  return function DeferredRoute(props: P): ReactNode {
    return (
      <Suspense fallback={<Fallback />}>
        <Component {...props} />
      </Suspense>
    );
  };
}
