import { Switch as RadixSwitch } from "radix-ui";
import { cn } from "@/lib/cn";

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  className?: string;
}

export function Switch({ checked, onCheckedChange, label, className }: SwitchProps) {
  return (
    <RadixSwitch.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      aria-label={label}
      className={cn(
        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 data-[state=checked]:bg-seal data-[state=unchecked]:bg-outline",
        "after:absolute after:-inset-2 after:content-['']",
        className,
      )}
    >
      <RadixSwitch.Thumb className="block size-6 rounded-full bg-white shadow-1 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] data-[state=checked]:translate-x-5" />
    </RadixSwitch.Root>
  );
}
