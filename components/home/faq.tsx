import Link from "next/link";
import { getAllFaqs } from "@/services/faq";
import { getHomeQuestion } from "@/services/home";
import AccordionItem from "@/components/ui/accordion-item";
import SectionHeading from "@/components/ui/section-heading";

/** Nombre de questions affichées sur la home (la suite est sur /faq). */
const HOME_FAQ_LIMIT = 5;

export default async function Faq() {
  const [question, faqs] = await Promise.all([
    getHomeQuestion(),
    getAllFaqs(),
  ]);

  if (!question?.online || faqs.length === 0) {
    return null;
  }

  return (
    <section id="faq" className="container pt-[104px] pb-24">
      <div className="row gy-14">
        <div className="col-12 lg:col-4 flex flex-col gap-3.5">
          {question.title && (
            <SectionHeading
              eyebrow={question.baseline ?? undefined}
              title={question.title}
              accent={question.subtitle ?? undefined}
              intro={question.description}
              introClassName="text-[17px] text-muted"
            />
          )}
          <p className="m-0 text-[17px] text-muted">
            Une autre question ?{" "}
            <Link href="/contact" className="underline">
              Écrivez-nous
            </Link>
            , nous répondons sous 48 h.
          </p>
        </div>
        <div className="col-12 lg:col-8 flex flex-col gap-3">
          {faqs.slice(0, HOME_FAQ_LIMIT).map((faq, i) => (
            <AccordionItem
              key={faq.id}
              question={faq.question}
              defaultOpen={i === 0}
            >
              {faq.answer && (
                <p className="m-0 whitespace-pre-line">{faq.answer}</p>
              )}
              <Link
                href={`/faq/${faq.slug}`}
                className="mt-3 inline-block font-semibold text-primary underline"
              >
                En savoir plus
              </Link>
            </AccordionItem>
          ))}
          {faqs.length > HOME_FAQ_LIMIT && (
            <Link
              href="/faq"
              className="mt-3 self-start font-semibold underline"
            >
              Toutes les questions
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
