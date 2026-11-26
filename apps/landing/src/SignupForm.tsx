import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, Loader2, Lock } from "lucide-react";
import { backendEnabled, joinBeta, type JoinResult } from "@/lib/backend";

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
const YEARS = ["1st year", "2nd year", "3rd year", "4th year", "Postgraduate", "Recently graduated"];

type Status = "idle" | "sending" | "success" | "error";

interface Values {
  name: string;
  email: string;
  college: string;
  year: string;
  frustration: string;
}

const EMPTY: Values = { name: "", email: "", college: "", year: "", frustration: "" };

function validate(values: Values): Partial<Record<keyof Values, string>> {
  const errors: Partial<Record<keyof Values, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Tell us what to call you.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "That email doesn't look complete, for example name@college.edu.";
  if (values.college.trim().length < 2) errors.college = "Which college or university are you at?";
  if (!values.year) errors.year = "Pick your year.";
  return errors;
}

function utmParams(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 80);
  }
  return out;
}

const inputClass = "h-13 w-full rounded-[12px] bg-surface px-4 text-[16px] text-ink ring-1 ring-outline ring-inset outline-none transition-shadow placeholder:text-ink-3 focus:ring-2 focus:ring-focus aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-danger";

function FieldShell({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-medium">
        {label} {optional ? <span className="font-normal text-ink-3">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-1.5 text-[14px] text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          {error}
        </p>
      ) : null}
    </div>
  );
}

// Collects ONLY name, email, college and year (+ optional free text). Never an ID number,
// phone OTP or DigiLocker credential.
export function SignupForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const [joined, setJoined] = useState<JoinResult | null>(null);
  const errors = touched ? validate(values) : {};

  function update(key: keyof Values) {
    return function onChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
      setValues({ ...values, [key]: event.target.value });
    };
  }
  function changeHoneypot(event: React.ChangeEvent<HTMLInputElement>) {
    setHoneypot(event.target.value);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (Object.keys(validate(values)).length > 0) return;
    if (honeypot) {
      setStatus("success");
      return;
    }
    if (backendEnabled()) {
      setStatus("sending");
      const result = await joinBeta({ name: values.name.trim(), email: values.email.trim(), college: values.college.trim(), year: values.year, frustration: values.frustration.trim(), utm: utmParams() });
      if (result) {
        setJoined(result);
        setStatus("success");
        setValues(EMPTY);
      } else setStatus("error");
      return;
    }
    if (!ENDPOINT) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, ...utmParams(), _subject: "DigiLocker, Unlocked beta sign-up" }),
      });
      setStatus(response.ok ? "success" : "error");
      if (response.ok) setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-[28px] bg-surface p-6 shadow-3 ring-1 ring-line sm:p-10">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-start py-10" role="status">
            <span className="grid size-14 place-items-center rounded-full bg-verified-soft text-verified">
              <CircleCheck aria-hidden className="size-7" strokeWidth={1.75} />
            </span>
            <h3 className="mt-5 text-[28px] font-semibold tracking-[-0.02em]">{joined ? (joined.existing ? "You're already on the list." : "You're on the list.") : "You're on the list."}</h3>
            {joined ? (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-seal-soft px-4 py-1.5 text-[15px] font-semibold text-seal">
                {joined.founding ? `Founding Tester #${joined.position}` : `Sign-up #${joined.position}`}
              </p>
            ) : null}
            <p className="mt-3 max-w-[42ch] text-[17px] text-ink-2 text-pretty">{joined && !joined.founding ? "We'll email you when the beta opens." : "We'll email you when the beta opens. Your Founding Tester badge is waiting."}</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="privacy-note">
            <div className="sm:col-span-2">
              <FieldShell id="name" label="Name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" className={inputClass} value={values.name} onChange={update("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} placeholder="What should we call you?" />
              </FieldShell>
            </div>
            <div className="sm:col-span-2">
              <FieldShell id="email" label="Email" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" className={inputClass} value={values.email} onChange={update("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} placeholder="name@college.edu" />
              </FieldShell>
            </div>
            <FieldShell id="college" label="College" error={errors.college}>
              <input id="college" name="college" autoComplete="organization" className={inputClass} value={values.college} onChange={update("college")} aria-invalid={Boolean(errors.college)} aria-describedby={errors.college ? "college-error" : undefined} placeholder="e.g. Thapar Institute" />
            </FieldShell>
            <FieldShell id="year" label="Year" error={errors.year}>
              <select id="year" name="year" className={inputClass} value={values.year} onChange={update("year")} aria-invalid={Boolean(errors.year)} aria-describedby={errors.year ? "year-error" : undefined}>
                <option value="">Select…</option>
                {YEARS.map(function option(y) {
                  return (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  );
                })}
              </select>
            </FieldShell>
            <div className="sm:col-span-2">
              <FieldShell id="frustration" label="What frustrates you about DigiLocker?" optional>
                <textarea id="frustration" name="frustration" rows={3} maxLength={500} className={`${inputClass} h-auto py-3`} value={values.frustration} onChange={update("frustration")} placeholder="One sentence is plenty." />
              </FieldShell>
            </div>
            <div aria-hidden className="absolute -left-[9999px]">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={changeHoneypot} />
            </div>
            <div className="flex flex-col gap-4 sm:col-span-2">
              {status === "error" ? (
                <p role="alert" className="flex items-start gap-2 rounded-[12px] bg-danger-soft p-3 text-[15px] text-danger">
                  <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
                  {ENDPOINT || backendEnabled() ? "We couldn't save that just now. Check your connection and try again." : "Sign-ups open soon. The form isn't connected yet; please check back in a day or two."}
                </p>
              ) : null}
              <button type="submit" disabled={status === "sending"} className="inline-flex h-13 items-center justify-center gap-2 rounded-[14px] bg-seal px-6 text-[16px] font-semibold text-on-seal shadow-2 transition-[background-color,transform] hover:bg-seal-strong active:scale-[0.98] disabled:opacity-60 sm:w-fit">
                {status === "sending" ? <Loader2 aria-hidden className="size-5 animate-spin" /> : null}
                {status === "sending" ? "Joining…" : "Join the beta"}
              </button>
              <p id="privacy-note" className="flex items-start gap-2 text-[14px] text-ink-2 text-pretty">
                <Lock aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
                We use your details only to invite you to the beta and testing, and delete them when the project ends. We'll never ask for Aadhaar, an OTP or your DigiLocker login.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
