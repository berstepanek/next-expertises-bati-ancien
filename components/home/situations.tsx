import Link from "next/link";
import { getHomeSituations } from "@/services/home";
import ButtonLink from "@/components/ui/button-link";
import SectionHeading from "@/components/ui/section-heading";

export default async function Situations() {
  const situations = await getHomeSituations();

  if (!situations || (!situations.title && situations.situations.length === 0)) {
    return null;
  }

  return (
    <>
      {situations?.online && (
        <section className="bg-linear-to-br from-gradient-start to-gradient-end text-paper">
          <div className="container py-24">
            <div className="row gy-14 items-start">
              <div className="col-12 lg:col-5 flex flex-col gap-[18px] lg:pr-10">
                <SectionHeading
                  eyebrow={situations.baseline ?? undefined}
                  title={situations.title ?? ""}
                  intro={situations.description}
                  dark
                  titleClassName="text-[clamp(30px,3.6vw,42px)] leading-[1.12]"
                  introClassName="text-lg text-on-dark-muted"
                  className="gap-[18px]"
                />
                <ButtonLink
                  href="/contact"
                  size="md"
                  className="mt-2 min-h-12 self-start px-[22px]"
                >
                  Décrire ma situation
                </ButtonLink>
              </div>

              <div className="col-12 lg:col-7">
                <ul className="row g-[14px] m-0 list-none p-0">
                  {situations.situations.map((situation, i) => (
                    <li key={situation.id} className="col-12 sm:col-6 flex">
                      <Link
                        href={`/situations/${situation.slug}`}
                        className="flex w-full gap-3 rounded-2xl border border-paper/20 bg-paper/10 px-5 py-[18px] text-base text-paper transition-colors hover:border-paper/40 hover:bg-paper/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <span
                          className="font-bold text-accent"
                          aria-hidden="true"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {situation.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
