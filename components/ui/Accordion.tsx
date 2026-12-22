import Link from "next/link";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/faq";

export function Accordion({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-heading font-semibold text-text [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-primary-text transition-transform duration-300 ease-out-soft group-open:rotate-45"
            >
              <Plus className="size-4" strokeWidth={1.75} />
            </span>
          </summary>
          <p className="max-w-2xl pr-12 pb-6 text-body text-muted group-open:animate-reveal">
            {item.answer}
            {item.link && (
              <>
                {" "}
                <Link
                  href={item.link.href}
                  className="font-semibold text-primary-text underline decoration-gold/60 underline-offset-2"
                >
                  {item.link.label}
                </Link>
              </>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}
