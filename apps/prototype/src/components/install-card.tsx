import { CheckCircle2, Download, Share, SquarePlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useInstall } from "@/lib/install";
import { useT } from "@/i18n";
import { cn } from "@/lib/cn";

// Install the prototype as an app: one tap where the browser allows it, clear steps on iPhone.
export function InstallCard({ className }: { className?: string }) {
  const t = useT();
  const { mode, install } = useInstall();
  async function run() {
    const ok = await install();
    if (ok) toast(t("install.done"));
  }
  if (mode === "installed") {
    return (
      <div className={cn("flex items-center gap-3 p-4", className)}>
        <CheckCircle2 aria-hidden className="size-5 shrink-0 text-verified" strokeWidth={1.75} />
        <p className="text-footnote text-pretty">{t("install.installed")}</p>
      </div>
    );
  }
  return (
    <div className={cn("space-y-3 p-4", className)}>
      <p className="text-footnote text-ink-2 text-pretty">{t("install.body")}</p>
      {mode === "prompt" ? (
        <Button block onClick={run}>
          <Download />
          {t("install.button")}
        </Button>
      ) : mode === "ios" ? (
        <ol className="space-y-2 text-footnote">
          <li className="flex items-center gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-seal-soft text-seal [&_svg]:size-4">
              <Share />
            </span>
            {t("install.ios1")}
          </li>
          <li className="flex items-center gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-seal-soft text-seal [&_svg]:size-4">
              <SquarePlus />
            </span>
            {t("install.ios2")}
          </li>
        </ol>
      ) : (
        <p className="flex items-center gap-2.5 text-footnote">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-seal-soft text-seal [&_svg]:size-4">
            <Download />
          </span>
          {t("install.manual")}
        </p>
      )}
    </div>
  );
}
