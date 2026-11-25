import type { ReactNode } from "react";
import { Dialog as RadixDialog } from "radix-ui";
import { X } from "lucide-react";
import { IconButton } from "./button";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n";

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}

// Desktop modal: a floating card with one primary action and a clearly visible close (Handout 04).
export function Modal({ open, onOpenChange, title, description, children, footer, width = 560 }: ModalProps) {
  const t = useT();
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-40 bg-[oklch(0.2_0.02_262/0.42)] backdrop-blur-[2px] data-[state=open]:animate-in" />
        <RadixDialog.Content
          aria-describedby={description ? undefined : undefined}
          style={{ maxWidth: width }}
          className={cn("fixed top-1/2 left-1/2 z-50 flex max-h-[88vh] w-[calc(100%-48px)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-panel bg-paper shadow-3 outline-none")}
        >
          <div className="flex items-start gap-4 px-8 pt-7 pb-5">
            <div className="min-w-0 flex-1">
              <RadixDialog.Title className="text-title2 font-semibold tracking-tight">{title}</RadixDialog.Title>
              {description ? <RadixDialog.Description className="mt-1.5 text-body text-ink-2">{description}</RadixDialog.Description> : <RadixDialog.Description className="sr-only">{title}</RadixDialog.Description>}
            </div>
            <RadixDialog.Close asChild>
              <IconButton label={t("common.close")} tone="surface">
                <X />
              </IconButton>
            </RadixDialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-8 pb-6">{children}</div>
          {footer ? <div className="flex justify-end gap-3 border-t border-line px-8 py-5">{footer}</div> : null}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
