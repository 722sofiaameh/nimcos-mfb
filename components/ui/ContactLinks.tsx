import { telHref } from "@/lib/site";

const linkClass = "font-semibold text-primary-text underline decoration-gold/60 underline-offset-2";

export function EmailLink({ email }: { email: string }) {
  return (
    <a href={`mailto:${email}`} className={linkClass}>
      {email}
    </a>
  );
}

export function PhoneLink({ phone }: { phone: string }) {
  return (
    <a href={telHref(phone)} className={`${linkClass} whitespace-nowrap`}>
      {phone}
    </a>
  );
}
