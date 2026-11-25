import { Toaster as SonnerToaster } from "sonner";

export function Toaster({ position = "top-center" }: { position?: "top-center" | "bottom-center" | "bottom-right" }) {
  return (
    <SonnerToaster
      position={position}
      offset={16}
      duration={4000}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-[calc(100%-32px)] max-w-[358px] items-center gap-3 rounded-[16px] bg-ink px-4 py-3 text-footnote text-on-ink shadow-3 mx-auto",
          title: "font-medium",
          description: "text-on-ink/80",
          actionButton: "ml-auto rounded-[10px] bg-white/14 px-3 py-1.5 text-footnote font-semibold text-on-ink hover:bg-white/22",
          icon: "[&_svg]:size-5",
        },
      }}
    />
  );
}
