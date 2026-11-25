import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  hint?: ReactNode;
  error?: string;
  valid?: boolean;
  prefix?: string;
  mono?: boolean;
  trailing?: ReactNode;
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field({ label, hint, error, valid, prefix, mono, trailing, className, id, ...props }, ref) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className="text-footnote font-medium text-ink">
        {label}
      </label>
      <div
        className={cn(
          "flex h-13 items-center gap-2 rounded-input bg-surface px-4 ring-1 ring-inset ring-outline transition-shadow duration-150 focus-within:ring-2 focus-within:ring-focus",
          error && "ring-2 ring-danger focus-within:ring-danger",
          valid && !error && "ring-verified",
        )}
      >
        {prefix ? <span className="font-mono text-body text-ink-3 tabular">{prefix}</span> : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={cn("h-full min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-ink-3", mono && "font-mono tracking-[0.06em] tabular")}
          {...props}
        />
        {valid && !error ? <CircleCheck aria-hidden className="size-5 text-verified" strokeWidth={1.75} /> : null}
        {trailing}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="flex items-start gap-1.5 text-footnote text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-footnote text-ink-2">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
