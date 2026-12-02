import type { ReactNode } from "react";
import { Drawer } from "vaul";
import { X } from "lucide-react";
import { usePortalContainer } from "./portal";
import { IconButton } from "./button";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n";

export interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  tall?: boolean;
  hideTitle?: boolean;
  testId?: string;
}

// Bottom sheet: draggable, one clear primary action in the footer, always a visible close.
export function Sheet({ open, onOpenChange, title, description, children, footer, tall, hideTitle, testId }: SheetProps) {
  const container = usePortalContainer();
  const t = useT();
  function close() {
    onOpenChange(false);
  }
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} container={container ?? undefined}>
      <Drawer.Portal container={container ?? undefined}>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-[oklch(0.2_0.02_262/0.16)]" />
        <Drawer.Content
          data-testid={testId}
          aria-describedby={undefined}
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 flex max-h-[92%] flex-col rounded-t-sheet bg-paper shadow-3 outline-none",
            tall && "h-[92%]",
          )}
        >
          <div className="flex justify-center pt-2 pb-1">
            <Drawer.Handle className="!h-1.5 !w-10 !rounded-full !bg-line-strong" />
          </div>
          <div className={cn("flex items-start gap-3 px-6 pt-2 pb-4", hideTitle && "sr-only")}>
            <div className="min-w-0 flex-1">
              <Drawer.Title className="text-title3 font-semibold text-balance">{title}</Drawer.Title>
              {description ? <Drawer.Description className="mt-1 text-footnote text-ink-2 text-pretty">{description}</Drawer.Description> : null}
            </div>
            <IconButton label={t("common.close")} tone="surface" onClick={close} className="-mt-1 -mr-2 size-10">
              <X />
            </IconButton>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-4">{children}</div>
          {footer ? <div className="safe-bottom border-t border-line bg-paper px-6 pt-4 pb-6">{footer}</div> : <div className="safe-bottom pb-4" />}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
