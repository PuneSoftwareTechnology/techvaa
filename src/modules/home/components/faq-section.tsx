import type { ReactNode } from "react";
import { Container } from "@/components/common/container";
import { SectionHeader } from "@/components/common/section-header";
import { Reveal } from "@/components/common/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqDTO } from "@/types";
import { RichTextContent } from "@/components/common/rich-text-content";

/**
 * Renders the FAQ accordion. The matching FAQPage JSON-LD is emitted by the
 * page (see lib/jsonld → faqSchema) so the markup and structured data stay in
 * sync from one data source.
 *
 * Answers are force-mounted so every answer ships in the server-rendered HTML
 * (crawlable by Google); closed ones are merely hidden, not unmounted.
 */
export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  description = "Everything you need to know about courses, batches, and placements.",
  embedded = false,
}: {
  faqs: FaqDTO[];
  title?: string;
  description?: string;
  /**
   * Render inline inside an existing column (e.g. the blog article column)
   * instead of as a full-width, centred page section.
   */
  embedded?: boolean;
}) {
  if (faqs.length === 0) return null;
  const Wrapper = embedded ? EmbeddedWrapper : PageWrapper;
  return (
    <Wrapper>
      <SectionHeader
        as="h2"
        eyebrow="FAQ"
        title={title}
        description={description}
        align={embedded ? "left" : "center"}
      />
      <Reveal className={embedded ? "mt-6" : "mt-10"}>
        <Accordion type="single" collapsible className="w-full gap-3">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="rounded-xl border border-border/60 bg-card/40 px-5 shadow-sm backdrop-blur transition-all duration-200 hover:border-primary/40 hover:shadow-md data-open:border-primary/50 data-open:bg-card data-open:shadow-md"
            >
              <AccordionTrigger className="py-4 text-left text-base font-semibold no-underline hover:no-underline data-open:text-primary **:data-[slot=accordion-trigger-icon]:flex **:data-[slot=accordion-trigger-icon]:size-7 **:data-[slot=accordion-trigger-icon]:items-center **:data-[slot=accordion-trigger-icon]:justify-center **:data-[slot=accordion-trigger-icon]:rounded-full **:data-[slot=accordion-trigger-icon]:bg-primary/10 **:data-[slot=accordion-trigger-icon]:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent forceMount>
                <RichTextContent
                  html={faq.answer}
                  className="prose-sm prose-p:text-muted-foreground prose-li:text-muted-foreground"
                />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Wrapper>
  );
}

function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="faq-title" className="py-12 sm:py-20">
      <Container className="max-w-3xl">{children}</Container>
    </section>
  );
}

function EmbeddedWrapper({ children }: { children: ReactNode }) {
  return (
    <section
      aria-labelledby="faq-title"
      className="mt-12 border-t border-border pt-10"
    >
      {children}
    </section>
  );
}
