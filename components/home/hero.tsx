import Image from "next/image";
import Link from "next/link";
import { getHomeHero } from "@/services/home";
import ButtonLink from "@/components/ui/button-link";
import Icon from "@/components/ui/icon";
import CallbackDialog from "../layout/callback-dialog";

export default async function Hero() {
  const hero = await getHomeHero();

  return (
    <>
      {hero?.online && (
        <section
          id="top"
          className="on-dark relative isolate overflow-hidden bg-ink text-white"
        >
          {hero?.image && (
            <Image
              src={hero.image.sourceUrl}
              alt={hero.image.altText ?? ""}
              fill
              priority
              sizes="100vw"
              className="-z-10 object-cover object-[center_40%]"
            />
          )}
          <div
            className="hero-overlay absolute inset-0 -z-10"
            aria-hidden="true"
          />
          <div className="container pt-[100px] sm:pt-[200px] pb-28">
            <div className="row">
              <div className="col-12 lg:col-8 flex max-w-[720px] flex-col gap-6">
                {hero && (hero.title || hero.subtitle) && (
                  <h1 className="m-0 text-[clamp(40px,5.4vw,64px)] leading-[1.05] font-semibold tracking-[-0.02em] text-white">
                    {hero.title}
                    {hero.title && hero.subtitle && " "}
                    {hero.subtitle && (
                      <span className="font-serif font-normal text-primary italic">
                        {hero.subtitle}
                      </span>
                    )}
                  </h1>
                )}
                {hero?.description && (
                  <p className="m-0 max-w-[560px] whitespace-pre-line text-[19px] text-white">
                    {hero.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  <ButtonLink href="/contact" withArrow>
                    Demander une expertise
                  </ButtonLink>
                  <CallbackDialog className="inline-flex lg:hidden" />
                </div>
                {hero && hero.situations.length > 0 && (
                  <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-7 gap-y-3 p-0 text-[15px] font-medium text-paper">
                    {hero.situations.map((situation) => (
                      <li key={situation.id}>
                        <Link
                          href={`/situations/${situation.slug}`}
                          className="flex items-center gap-2 rounded-sm underline-offset-4 text-white hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                          <Icon
                            name="check"
                            className="size-[18px] shrink-0 text-accent"
                          />
                          {situation.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
