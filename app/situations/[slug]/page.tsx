import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSituations, getSituationBySlug } from "@/services/situation";
import { site } from "@/lib/content";
import ButtonLink from "@/components/ui/button-link";
import JsonLd from "@/components/seo/json-ld";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  pageMetadata,
  toPlainText,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const situations = await getAllSituations();
  return situations.map((situation) => ({ slug: situation.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const situation = await getSituationBySlug(slug);
  if (!situation) return {};

  const name = situation.name || situation.title;
  return pageMetadata({
    title: name,
    description:
      situation.shortDescription ||
      toPlainText(situation.excerpt) ||
      toPlainText(situation.longDescription) ||
      `${name} : expertise indépendante du bâti ancien par ${site.expertName}.`,
    path: `/situations/${situation.slug}`,
    image: situation.image && {
      url: situation.image.sourceUrl,
      width: situation.image.width,
      height: situation.image.height,
      alt: situation.image.altText,
    },
  });
}

export default async function SituationPage({ params }: Props) {
  const { slug } = await params;
  const situation = await getSituationBySlug(slug);

  if (!situation) {
    notFound();
  }

  const name = situation.name || situation.title;
  const path = `/situations/${situation.slug}`;
  // Textarea SCF : un paragraphe par bloc séparé d'une ligne vide.
  const paragraphs = (situation.longDescription ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name,
            description:
              situation.shortDescription ||
              toPlainText(situation.excerpt || situation.longDescription),
            url: absoluteUrl(path),
            ...(situation.image && { image: situation.image.sourceUrl }),
          },
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Votre situation", path: "/situations" },
            { name, path },
          ]),
        ]}
      />
      <section className="on-dark bg-linear-to-br from-gradient-start to-gradient-end">
        <div className="container py-24">
          <div className="row gy-10">
            <div className="col-12 lg:col-8 flex flex-col gap-5 text-paper">
              <Link
                href="/situations"
                className="self-start text-[15px] text-on-dark-muted hover:text-paper"
              >
                ← Toutes les situations
              </Link>
              <span className="eyebrow text-accent">Situation</span>
              <h1 className="h2 m-0 max-w-[820px] text-[clamp(34px,4.6vw,54px)] leading-[1.08]">
                {name}
              </h1>
              {situation.shortDescription && (
                <p className="m-0 max-w-[680px] text-lg text-on-dark-muted">
                  {situation.shortDescription}
                </p>
              )}
            </div>

            <aside className="col-12 lg:col-4">
              <div className="flex flex-col gap-4 overflow-hidden rounded-[28px] border border-line bg-white">
                {situation.image && (
                  <div className="relative aspect-[16/10] bg-paper">
                    <Image
                      src={situation.image.sourceUrl}
                      alt={situation.image.altText || ""}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                )}
                <div
                  className={`flex flex-col gap-4 px-7 pb-7 ${situation.image ? "" : "pt-7"}`}
                >
                  <h2 className="m-0 text-[22px] leading-[1.2] font-semibold">
                    Vous êtes dans cette situation&nbsp;?
                  </h2>
                  <p className="m-0 text-base text-muted">
                    Décrivez-nous votre cas : vous recevez un devis avant toute
                    visite.
                  </p>
                  <ButtonLink
                    href="/contact"
                    variant="outline-primary"
                    withArrow
                    className="min-h-[50px] gap-2 px-5"
                  >
                    Décrire ma situation
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section>
        <div className="container py-24">
          <div className="flex flex-col gap-5">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="m-0 whitespace-pre-line text-lg text-muted-dark"
              >
                {p}
              </p>
            ))}
            {situation.content && (
              <div
                className="cms-content flex flex-col gap-5 text-lg text-muted-dark [&_h2]:m-0 [&_h2]:mt-4 [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:text-ink [&_h3]:m-0 [&_h3]:mt-2 [&_h3]:text-[22px] [&_h3]:font-semibold [&_h3]:text-ink [&_p]:m-0 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:m-0 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-primary [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: situation.content }}
              />
            )}
            {paragraphs.length === 0 && !situation.content && (
              <p className="m-0 text-lg text-muted">
                Le détail de cette situation sera bientôt disponible.
                Contactez-nous pour en savoir plus.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
