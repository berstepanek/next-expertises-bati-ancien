import { Metadata } from "next";
import { getAllExpertises } from "@/services/expertise";
import { getPageByName } from "@/services/pages";
import SectionHeading from "@/components/ui/section-heading";
import ExpertiseCard from "@/components/expertise/expertise-card";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Nos expertises",
    description:
      "Diagnostic des désordres, expertise avant achat, litiges travaux : toutes les expertises indépendantes pour les maisons et bâtiments anciens.",
    path: "/expertises",
  });
}

export default async function ExpertisesPage() {
  // Contenu riche éditable : page WordPress « Les expertises » (vide = rien affiché).
  const [expertises, page] = await Promise.all([
    getAllExpertises(),
    getPageByName("expertises").catch(() => null),
  ]);
  const content: string | null = page?.content?.trim() || null;

  return (
    <>
      <section className="on-dark text-paper bg-linear-to-br from-gradient-start to-gradient-end">
        <div className="container py-24">
          <SectionHeading
            as="h1"
            eyebrow="Nos missions"
            title="Les"
            accent="expertises"
            intro="Diagnostic des désordres, expertise avant achat, litiges et assistance : chaque mission répond à une situation précise."
            dark
            introClassName="text-lg text-on-dark-muted max-w-[640px]"
          />
        </div>
      </section>

      <section>
        <div className="container py-24">
          {expertises.length === 0 ? (
            <p className="m-0 text-lg text-muted">
              Aucune expertise n&apos;est disponible pour le moment.
            </p>
          ) : (
            <ul className="row g-6 m-0 list-none p-0">
              {expertises.map((expertise, i) => (
                <li
                  key={expertise.id}
                  className="col-12 md:col-6 lg:col-4 flex"
                >
                  <ExpertiseCard expertise={expertise} index={i} />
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
