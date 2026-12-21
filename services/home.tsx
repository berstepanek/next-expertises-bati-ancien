import { cache } from "react";
import { fetchGraphQL } from "../lib/graphql-client";
import type { ExpertiseImage } from "./expertise";

/** Section « Hero » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeHero = {
  /** SCF « Actif » (hero_online) */
  online: boolean | null;
  /** SCF « Titre » (hero_title) */
  title: string | null;
  /** SCF « Sous titre » (hero_subtitle) */
  subtitle: string | null;
  /** SCF « Description » (hero_description) */
  description: string | null;
  /** SCF « Image de fond » (hero_screenshot) */
  image: ExpertiseImage | null;
  /** SCF « Situations » (hero_situations), relation vers le CPT situations */
  situations: HomeSituationLink[];
};

/** Situation liée par une relation SCF, affichée comme lien vers /situations/[slug]. */
export type HomeSituationLink = { id: string; slug: string; name: string };

/** Section « Piliers d'intervention » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeIntervention = {
  /** SCF « Actif » (intervention_online) */
  online: boolean | null;
  /** SCF « Baseline » (intervention_baseline) */
  baseline: string | null;
  /** SCF « Titre » (intervention_title) */
  title: string | null;
  /** SCF « Sous titre » (intervention_subtitle) */
  subtitle: string | null;
  /** SCF « Description » (intervention_description) */
  description: string | null;
};

/** Section « Questions fréquentes » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeQuestion = {
  /** SCF « Actif » (question_online) */
  online: boolean | null;
  /** SCF « Baseline » (question_baseline) */
  baseline: string | null;
  /** SCF « Titre » (question_title) */
  title: string | null;
  /** SCF « Sous titre » (question_subtitle) */
  subtitle: string | null;
  /** SCF « Description » (question_description) */
  description: string | null;
};

/** Section « Situations » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeSituations = {
  /** SCF « Actif » (situations_online) */
  online: boolean | null;
  /** SCF « Titre » (situations_title) */
  title: string | null;
  /** SCF « Description » (situations_description) */
  description: string | null;
  /** SCF « Baseline » (situation_baseline) */
  baseline: string | null;
  /** SCF « Situations » (situations_list), relation vers le CPT situations */
  situations: HomeSituationLink[];
};

/** Ligne de répéteur titre + description (method_labels, rapport_labels). */
export type HomeItem = {
  /** SCF « Titre » (*_labels_title) */
  title: string;
  /** SCF « Description » (*_labels_description) */
  description: string | null;
};

/** Section « Méthode » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeMethod = {
  /** SCF « Actif » (method_online) */
  online: boolean | null;
  /** SCF « Titre » (method_title) */
  title: string | null;
  /** SCF « Description » (method_description) */
  description: string | null;
  /** SCF « Baseline » (method_baseline) */
  baseline: string | null;
  /** SCF « Libellés » (method_labels) */
  steps: HomeItem[];
};

/** Section « Rapport » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeReport = {
  /** SCF « Actif » (rapport_online) */
  online: boolean | null;
  /** SCF « Titre » (rapport_title) */
  title: string | null;
  /** SCF « Description » (rapport_description) */
  description: string | null;
  /** SCF « Baseline » (rapport_baseline) */
  baseline: string | null;
  /** SCF « Libellés » (rapport_labels) */
  items: HomeItem[];
};

/** Section « Votre interlocuteur » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeExpert = {
  /** SCF « Actif » (interlocutor_online) */
  online: boolean | null;
  /** SCF « Photo » (interlocutor_photo) */
  photo: ExpertiseImage | null;
  /** SCF « Titre » (interlocutor_title) */
  title: string | null;
  /** SCF « Description » (interlocutor_description) */
  description: string | null;
  /** SCF « Baseline » (interlocutor_baseline) */
  baseline: string | null;
  /** SCF « Libellés » (interlocutor_labels) */
  items: HomeItem[];
};

/** Avis client (ligne du répéteur testimony_item). */
export type HomeTestimony = {
  /** SCF « Nom » (testimony_item_name) */
  name: string | null;
  /** SCF « Description » (testimony_item_description) */
  description: string;
};

/** Section « Témoignages » de la home (groupe SCF `home` de la page d'accueil). */
export type HomeTestimonials = {
  /** SCF « Actif » (testimony_online) */
  online: boolean | null;
  /** SCF « Titre » (testimony_title) */
  title: string | null;
  /** SCF « Baseline » (testimony_baseline) */
  baseline: string | null;
  /** SCF « Avis » (testimony_item) */
  items: HomeTestimony[];
};

type RawImage = {
  node: {
    sourceUrl: string | null;
    altText: string | null;
    mediaDetails: { width: number | null; height: number | null } | null;
  } | null;
} | null;

// Node d'une relation SCF (ContentNode) : champs absents s'il ne s'agit pas d'une Situation.
type RawSituationNode = {
  id?: string;
  slug?: string;
  title?: string | null;
  situationFields?: {
    situationName: string | null;
    situationShortDescription: string | null;
  } | null;
};

const SITUATION_LINK_FIELDS = `
  nodes {
    ... on Situation {
      id
      slug
      title
      situationFields {
        situationName
        situationShortDescription
      }
    }
  }
`;

type RawHome = {
  heroOnline: boolean | null;
  heroTitle: string | null;
  heroSubtitle: string | null;
  heroDescription: string | null;
  heroScreenshot: RawImage;
  heroSituations: { nodes: RawSituationNode[] } | null;
  interventionOnline: boolean | null;
  interventionBaseline: string | null;
  interventionTitle: string | null;
  /** graphql_field_name SCF : « interventionSubTitle » (T majuscule) */
  interventionSubTitle: string | null;
  interventionDescription: string | null;
  situationsOnline: boolean | null;
  situationsTitre: string | null;
  situationsDescription: string | null;
  situationsBaseline: string | null;
  situationsList: { nodes: RawSituationNode[] } | null;
  methodOnline: boolean | null;
  methodTitle: string | null;
  methodDescription: string | null;
  methodBaseline: string | null;
  methodLabels:
    | {
        methodLabelsTitle: string | null;
        methodLabelsDescription: string | null;
      }[]
    | null;
  rapportOnline: boolean | null;
  rapportTitle: string | null;
  rapportDescription: string | null;
  rapportBaseline: string | null;
  rapportLabels:
    | {
        rapportLabelsTitle: string | null;
        rapportLabelsDescription: string | null;
      }[]
    | null;
  interlocutorOnline: boolean | null;
  interlocutorPhoto: RawImage;
  interlocutorTitle: string | null;
  interlocutorDescription: string | null;
  interlocutorBaseline: string | null;
  interlocutorLabels:
    | {
        interlocutorLabelsTitle: string | null;
        interlocutorLabelsDescription: string | null;
      }[]
    | null;
  testimonyOnline: boolean | null;
  testimonyTitle: string | null;
  testimonyBaseline: string | null;
  testimonyItem:
    | {
        testimonyItemDescription: string | null;
        /** graphql_field_name SCF : « testimonyitemName » (i minuscule) */
        testimonyitemName: string | null;
      }[]
    | null;
  questionOnline: boolean | null;
  questionBaseline: string | null;
  questionTitle: string | null;
  /** graphql_field_name SCF : « questionSubTitle » (T majuscule) */
  questionSubTitle: string | null;
  questionDescription: string | null;
};

const HOME_QUERY = `
  query Home {
    pageBy(uri: "/") {
      home {
        heroOnline
        heroTitle
        heroSubtitle
        heroDescription
        heroScreenshot {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        heroSituations {
          ${SITUATION_LINK_FIELDS}
        }
        interventionOnline
        interventionBaseline
        interventionTitle
        interventionSubTitle
        interventionDescription
          situationsOnline
        situationsTitre
        situationsDescription
        situationsBaseline
        situationsList {
          ${SITUATION_LINK_FIELDS}
        }
          methodOnline
        methodTitle
        methodDescription
        methodBaseline
        methodLabels {
          methodLabelsTitle
          methodLabelsDescription
        }
          rapportOnline
        rapportTitle
        rapportDescription
        rapportBaseline
        rapportLabels {
          rapportLabelsTitle
          rapportLabelsDescription
        }
          interlocutorOnline
        interlocutorPhoto {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        interlocutorTitle
        interlocutorDescription
        interlocutorBaseline
        interlocutorLabels {
          interlocutorLabelsTitle
          interlocutorLabelsDescription
        }
          testimonyOnline
        testimonyTitle
        testimonyBaseline
        testimonyItem {
          testimonyItemDescription
          testimonyitemName
        }
        questionOnline
        questionBaseline
        questionTitle
        questionSubTitle
        questionDescription
      }
    }
  }
`;

const clean = (value: string | null | undefined) => value?.trim() || null;

/** Nettoie les lignes d'un répéteur titre/description, en ignorant celles sans titre. */
function toItems<T>(
  rows: T[] | null,
  pick: (row: T) => [string | null, string | null],
): HomeItem[] {
  return (rows ?? []).flatMap((row) => {
    const [rawTitle, rawDescription] = pick(row);
    const title = clean(rawTitle);
    return title ? [{ title, description: clean(rawDescription) }] : [];
  });
}

function toImage(raw: RawImage): ExpertiseImage | null {
  const media = raw?.node;
  if (!media?.sourceUrl) return null;
  return {
    sourceUrl: media.sourceUrl,
    altText: clean(media.altText),
    width: media.mediaDetails?.width ?? null,
    height: media.mediaDetails?.height ?? null,
  };
}

/** Nodes d'une relation SCF vers des liens de situation (ignore ceux sans slug ni libellé). */
function toSituationLinks(
  nodes: RawSituationNode[] | undefined,
  pickLabel: (node: RawSituationNode) => string | null,
): HomeSituationLink[] {
  return (nodes ?? []).flatMap((node) => {
    const name = pickLabel(node);
    return node.id && node.slug && name
      ? [{ id: node.id, slug: node.slug, name }]
      : [];
  });
}

/** Un seul appel GraphQL par rendu, partagé entre les sections de la home. */
const getHome = cache(async (): Promise<RawHome | null> => {
  const data = await fetchGraphQL<{
    pageBy: { home: RawHome | null } | null;
  }>(HOME_QUERY);

  return data.pageBy?.home ?? null;
});

export async function getHomeHero(): Promise<HomeHero | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.heroOnline,
    title: clean(home.heroTitle),
    subtitle: clean(home.heroSubtitle),
    description: clean(home.heroDescription),
    image: toImage(home.heroScreenshot),
    situations: toSituationLinks(
      home.heroSituations?.nodes,
      (node) =>
        clean(node.situationFields?.situationName) ?? clean(node.title),
    ),
  };
}

export async function getHomeIntervention(): Promise<HomeIntervention | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.interventionOnline,
    baseline: clean(home.interventionBaseline),
    title: clean(home.interventionTitle),
    subtitle: clean(home.interventionSubTitle),
    description: clean(home.interventionDescription),
  };
}

export async function getHomeQuestion(): Promise<HomeQuestion | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.questionOnline,
    baseline: clean(home.questionBaseline),
    title: clean(home.questionTitle),
    subtitle: clean(home.questionSubTitle),
    description: clean(home.questionDescription),
  };
}

export async function getHomeSituations(): Promise<HomeSituations | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.situationsOnline,
    title: clean(home.situationsTitre),
    description: clean(home.situationsDescription),
    baseline: clean(home.situationsBaseline),
    situations: toSituationLinks(
      home.situationsList?.nodes,
      (node) =>
        clean(node.situationFields?.situationShortDescription) ??
        clean(node.situationFields?.situationName) ??
        clean(node.title),
    ),
  };
}

export async function getHomeMethod(): Promise<HomeMethod | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.methodOnline,
    title: clean(home.methodTitle),
    description: clean(home.methodDescription),
    baseline: clean(home.methodBaseline),
    steps: toItems(home.methodLabels, (row) => [
      row.methodLabelsTitle,
      row.methodLabelsDescription,
    ]),
  };
}

export async function getHomeReport(): Promise<HomeReport | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.rapportOnline,
    title: clean(home.rapportTitle),
    description: clean(home.rapportDescription),
    baseline: clean(home.rapportBaseline),
    items: toItems(home.rapportLabels, (row) => [
      row.rapportLabelsTitle,
      row.rapportLabelsDescription,
    ]),
  };
}

export async function getHomeExpert(): Promise<HomeExpert | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.interlocutorOnline,
    photo: toImage(home.interlocutorPhoto),
    title: clean(home.interlocutorTitle),
    description: clean(home.interlocutorDescription),
    baseline: clean(home.interlocutorBaseline),
    items: toItems(home.interlocutorLabels, (row) => [
      row.interlocutorLabelsTitle,
      row.interlocutorLabelsDescription,
    ]),
  };
}

export async function getHomeTestimonials(): Promise<HomeTestimonials | null> {
  const home = await getHome();
  if (!home) return null;

  return {
    online: home.testimonyOnline,
    title: clean(home.testimonyTitle),
    baseline: clean(home.testimonyBaseline),
    items: (home.testimonyItem ?? []).flatMap((row) => {
      const description = clean(row.testimonyItemDescription);
      return description
        ? [{ description, name: clean(row.testimonyitemName) }]
        : [];
    }),
  };
}
