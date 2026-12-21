import Image from "next/image";
import Link from "next/link";
import type { Situation } from "@/services/situation";
import Icon from "@/components/ui/icon";

type Props = {
  situation: Situation;
  /** Position dans la liste (0-based), affichée en « 01 », « 02 »… */
  index: number;
  /** Niveau du titre selon la hiérarchie de la page */
  headingLevel?: "h2" | "h3";
};

export default function SituationCard({
  situation,
  index,
  headingLevel: Heading = "h2",
}: Props) {
  const name = situation.name || situation.title;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-card">
      {situation.image ? (
        <div className="relative aspect-[16/10] bg-paper">
          <Image
            src={situation.image.sourceUrl}
            alt={situation.image.altText || ""}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <span
            className="absolute top-5 right-6 font-serif text-[48px] leading-none italic text-accent drop-shadow"
            aria-hidden="true"
          >
            {number}
          </span>
        </div>
      ) : (
        <div className="flex justify-end bg-linear-to-br from-gradient-start to-gradient-end px-7 pt-7 pb-6">
          <span
            className="font-serif text-[56px] leading-none italic text-accent"
            aria-hidden="true"
          >
            {number}
          </span>
        </div>
      )}
      <div className="flex grow flex-col gap-4 p-7">
        <Heading className="m-0 text-[26px] leading-[1.15] font-semibold tracking-[-0.01em] text-ink">
          {name}
        </Heading>
        {situation.shortDescription ? (
          <p className="m-0 text-[17px] text-muted-dark">
            {situation.shortDescription}
          </p>
        ) : (
          situation.excerpt && (
            <div
              className="text-[17px] text-muted-dark [&_p]:m-0"
              dangerouslySetInnerHTML={{ __html: situation.excerpt }}
            />
          )
        )}
        <Link
          href={`/situations/${situation.slug}`}
          className="btn mt-auto min-h-[50px] gap-2 border-[1.5px] border-primary text-base text-primary hover:bg-primary hover:text-white"
        >
          Voir la situation
          <Icon name="arrow" className="size-[18px]" />
        </Link>
      </div>
    </article>
  );
}
