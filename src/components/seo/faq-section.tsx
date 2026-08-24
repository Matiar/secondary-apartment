import type { FaqItem } from "@/content/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPageJsonLd } from "@/lib/seo";

export function FaqSection({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mt-10" aria-labelledby="faq-heading">
      <JsonLd data={faqPageJsonLd(items)} />
      <h2 id="faq-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
        Frequently asked questions
      </h2>
      <dl className="mt-6 grid gap-3">
        {items.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-border/60 bg-surface/60 p-5 shadow-soft"
          >
            <dt className="text-sm font-semibold tracking-tight">{item.question}</dt>
            <dd className="mt-2 text-sm leading-6 text-muted">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
