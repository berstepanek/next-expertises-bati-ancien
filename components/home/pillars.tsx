import { getAllExpertises } from "@/services/expertise";
import { getHomeIntervention } from "@/services/home";
import SectionHeading from "@/components/ui/section-heading";
import ExpertiseCard from "@/components/expertise/expertise-card";

export default async function Pillars() {
  const [intervention, expertises] = await Promise.all([
    getHomeIntervention(),
    getAllExpertises(),
  ]);

  if (!intervention?.online || expertises.length === 0) return null;

  return (
    <section
      id="expertises"
      className="scroll-mt-4 border-b border-line bg-white"
    >
      <div className="container pt-24 pb-[104px]">
        {intervention.title && (
          <SectionHeading
            eyebrow={intervention.baseline ?? undefined}
            title={intervention.title}
            accent={intervention.subtitle ?? undefined}
            intro={intervention.description}
            align="center"
            titleClassName="max-w-[820px] text-[clamp(34px,4.4vw,52px)] leading-[1.08]"
            introClassName="max-w-[640px] text-lg text-muted"
            className="mb-14"
          />
        )}

        <ul className="row g-6 m-0 list-none p-0">
          {expertises.map((expertise, i) => (
            <li key={expertise.id} className="col-12 md:col-6 lg:col-4 flex">
              <ExpertiseCard
                expertise={expertise}
                index={i}
                headingLevel="h3"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
