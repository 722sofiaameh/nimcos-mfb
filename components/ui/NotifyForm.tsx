"use client";

import Link from "next/link";
import { useEffect, useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

type NotifyFormProps = {
  endpoint?: string;
  className?: string;
};

const COOLDOWN_SECONDS = 30;
const FALLBACK_MAILTO = `mailto:${site.email}?subject=Notify%20me%20at%20launch`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NG_PHONE_RE = /^(?:0[789][01]\d{8}|(?:\+?234)[789][01]\d{8})$/;

function classifyContact(raw: string): "email" | "phone" | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (EMAIL_RE.test(trimmed)) return "email";
  const compactPhone = trimmed.replace(/[\s\-()]/g, "");
  if (NG_PHONE_RE.test(compactPhone)) return "phone";
  return null;
}

export function NotifyForm({ endpoint = "", className }: NotifyFormProps) {
  const contactId = useId();
  const consentId = useId();
  const honeypotId = useId();
  const errorId = useId();

  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">("idle");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1_000);
    return () => window.clearInterval(id);
  }, [cooldown]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (cooldown > 0 || status === "submitting") return;

    const contactType = classifyContact(contact);
    if (!contactType) {
      setError("Enter a valid Nigerian phone number (e.g. 0803 123 4567) or email address.");
      return;
    }
    if (!consent) {
      setError("Please tick the consent box so we can contact you at launch.");
      return;
    }

    setError(null);

    // Honeypot triggered: silently complete without sending network traffic.
    if (honeypot.trim().length > 0) {
      setStatus("submitted");
      setCooldown(COOLDOWN_SECONDS);
      return;
    }

    const trimmedEndpoint = endpoint.trim();
    if (!trimmedEndpoint) {
      const body = encodeURIComponent(`Please notify me when the NIMCOS MFB app launches.\nContact: ${contact.trim()}`);
      const mailtoLink = document.createElement("a");
      mailtoLink.href = `${FALLBACK_MAILTO}&body=${body}`;
      mailtoLink.click();
      setStatus("submitted");
      setCooldown(COOLDOWN_SECONDS);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(trimmedEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact: contact.trim(),
          contactType,
          consent: true,
        }),
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      setStatus("submitted");
      setContact("");
      setCooldown(COOLDOWN_SECONDS);
    } catch {
      setStatus("idle");
      setError("We could not save your request right now. Please try again in a moment.");
    }
  };

  const disabled = status === "submitting" || cooldown > 0;

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("max-w-[26rem] space-y-3.5", className)}>
      {/* Honeypot field for bots */}
      <div aria-hidden="true" className="pointer-events-none fixed -left-[9999px] size-0 overflow-hidden opacity-0">
        <label htmlFor={honeypotId}>Leave this field blank</label>
        <input
          id={honeypotId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor={contactId} className="sr-only">
          Nigerian phone number or email
        </label>
        <div className="flex flex-col gap-2 rounded-[1rem] border border-gold/35 bg-night/80 p-1.5 backdrop-blur-sm transition-colors focus-within:border-gold sm:flex-row sm:items-center">
          <input
            id={contactId}
            name="contact"
            type="text"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="0803 123 4567 or you@example.com"
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? errorId : undefined}
            className="h-11 min-w-0 flex-1 bg-transparent px-3.5 text-body text-paper placeholder:text-paper-muted/65 focus:outline-none"
          />
          <button
            type="submit"
            disabled={disabled}
            className={cn(
              "inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[0.6875rem] bg-paper px-5 text-label font-semibold text-ink transition-all",
              disabled ? "cursor-not-allowed opacity-60" : "hover:bg-khaki",
            )}
          >
            {status === "submitting" ? (
              "Sending..."
            ) : cooldown > 0 ? (
              `Wait ${cooldown}s`
            ) : (
              <>
                Notify me
                <ArrowRight className="size-3.5" strokeWidth={2.25} aria-hidden />
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex items-start gap-2.5 pl-0.5">
        <input
          id={consentId}
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (error) setError(null);
          }}
          className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-paper-line accent-gold"
        />
        <label htmlFor={consentId} className="cursor-pointer text-caption leading-[1.5] text-paper-muted">
          I agree that NIMCOS MFB may contact me about the app launch. See our{" "}
          <Link href="/privacy" className="font-semibold text-paper underline decoration-gold/60 underline-offset-2 hover:text-gold">
            Privacy policy
          </Link>
          .
        </label>
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-label font-medium text-gold">
          {error}
        </p>
      )}

      {status === "submitted" && !error && (
        <p role="status" className="text-label font-medium text-mint">
          {endpoint.trim()
            ? "You're on the list. We'll let you know when the app is ready."
            : "Your email app should open now. Send the message to join the launch list."}
        </p>
      )}
    </form>
  );
}
