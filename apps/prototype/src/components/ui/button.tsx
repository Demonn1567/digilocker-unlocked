import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium transition-[transform,background-color,box-shadow,color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.97] disabled:opacity-45 disabled:active:scale-100 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.75]",
  {
    variants: {
      variant: {
        primary: "bg-seal text-on-seal shadow-1 hover:bg-seal-strong",
        ink: "bg-ink text-on-ink shadow-1 hover:opacity-90",
        secondary: "bg-surface text-ink shadow-1 ring-1 ring-inset ring-line hover:bg-paper-2",
        soft: "bg-seal-soft text-seal hover:brightness-[0.97]",
        ghost: "text-ink hover:bg-paper-2",
        link: "text-seal underline-offset-4 hover:underline px-0",
        danger: "bg-danger text-on-danger shadow-1 hover:brightness-95",
        dangerSoft: "bg-danger-soft text-danger hover:brightness-[0.97]",
      },
      size: {
        lg: "h-13 rounded-button px-6 text-body",
        md: "h-11 rounded-button px-4 text-footnote",
        sm: "h-9 rounded-[10px] px-3 text-footnote",
      },
      block: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  },
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ className, variant, size, block, type = "button", ...props }, ref) {
  return <button ref={ref} type={type} className={cn(buttonVariants({ variant, size, block }), className)} {...props} />;
});

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: "plain" | "surface" | "onStock";
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ label, tone = "plain", className, children, type = "button", ...props }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-grid size-11 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-150 active:scale-[0.94] [&_svg]:size-[22px] [&_svg]:stroke-[1.75]",
        tone === "plain" && "text-ink hover:bg-paper-2",
        tone === "surface" && "bg-surface text-ink shadow-1 ring-1 ring-line hover:bg-paper-2",
        tone === "onStock" && "bg-white/12 text-on-stock backdrop-blur-sm hover:bg-white/20",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
