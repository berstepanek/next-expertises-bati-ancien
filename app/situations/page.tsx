import { Metadata } from "next";
import { getAllSituations } from "@/services/situation";
import { getPageByName } from "@/services/pages";
import SectionHeading from "@/components/ui/section-heading";
import SituationCard from "@/components/situation/situation-card";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Votre situation",
    description:
      "Fissures, humidité, désordres après travaux, achat d'une maison ancienne : retrouvez votre situation et l'expertise indépendante adaptée.",
    path: "/situations",
  });
}

export default async function SituationsPage() {
  // Contenu riche éditable : page WordPress « situations » (vide = rien affiché).
  const [situations, page] = await Promise.all([
    getAllSituations(),
    getPageByName("situations").catch(() => null),
  ]);
  const content: string | null = page?.content?.trim() || null;

  return (
    <>
      <section className="on-dark text-paper bg-linear-to-br from-gradient-start to-gradient-end">
        <div className="container py-24">
          <SectionHeading
            as="h1"
            eyebrow="Votre situation"
            title="Les"
            accent="situations"
            intro="Fissure, humidité, désordre après travaux, projet d'achat : chaque situation appelle une réponse précise et indépendante."
            dark
            introClassName="text-lg text-on-dark-muted max-w-[640px]"
          />
        </div>
      </section>

      <section>
        <div className="container py-24">
          {situations.length === 0 ? (
            <p className="m-0 text-lg text-muted">
              Aucune situation n&apos;est disponible pour le moment.
            </p>
          ) : (
            <ul className="row g-6 m-0 list-none p-0">
              {situations.map((situation, i) => (
                <li
                  key={situation.id}
                  className="col-12 md:col-6 lg:col-4 flex"
                >
                  <SituationCard situation={situation} index={i} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {content && (
        <section>
          <div className="container pb-24">
            <div
              className="cms-content flex flex-col gap-5 text-lg text-muted-dark [&_h2]:m-0 [&_h2]:mt-4 [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:text-ink [&_h3]:m-0 [&_h3]:mt-2 [&_h3]:text-[22px] [&_h3]:font-semibold [&_h3]:text-ink [&_p]:m-0 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:m-0 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-primary [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        </section>
      )}
    </>
  );
}
