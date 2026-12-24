import { engagements } from "@/lib/content/engagements";
import { getArticle } from "@/lib/content/articles";
import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { Container, PageHero } from "@/components/site/sections";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Schedule a Private Conversation | Heiridium",
  description:
    "Request a confidential conversation about your people, technology, client experience or business plans.",
  path: "/contact",
});

const expectations = [
  "A reply within two business days to set a time",
  "A 45-minute confidential conversation, by phone or video",
  "No preparation required, and no obligation",
  "An honest view of where to start, even if it is not with us",
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ article?: string; focus?: string }>;
}) {
  const query = await searchParams;
  const topics = new Map([
    ["people", "I’d like to discuss team leadership and accountability with Rob."],
    ["process", "I’d like to discuss business processes and technology with Mark."],
    ["experience", "I’d like to review our client experience with Tiffany Gilbaugh."],
    ["both", "I’d like help assessing both our team and our processes."],
    ["books", "Please send me pre-order information for all three forthcoming books by Mark Gilbaugh and Rebel Rob."],
  ]);
  for (const { slug, title } of engagements) {
    topics.set(slug, `I’d like to discuss the ${title} engagement with Heiridium.`);
  }
  const message = topics.get(query.focus ?? "") ?? "";
  const article =
    typeof query.article === "string" &&
    query.article.length <= 120 &&
    getArticle(query.article)
      ? query.article
      : "";
  return (
    <>
      <PageHero
        eyebrow="Private conversation"
        title="Start with a confidential conversation"
        intro="Tell us a little about your company and what is on your mind. Everything you share stays between you and our team."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-3xl font-semibold text-ink">What to expect</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {expectations.map((e) => (
                <li key={e} className="flex gap-3 text-ink">
                  <span
                    className="mt-3 h-0.5 w-4 shrink-0 bg-gold"
                    aria-hidden="true"
                  />
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
              <Lock
                className="mt-0.5 size-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <p>
                We never share your information or contact your employees,
                customers, or vendors.
              </p>
            </div>
          </div>
          <ConsultationForm key={message} article={article} initialMessage={message} />
        </Container>
      </section>
    </>
  );
}
