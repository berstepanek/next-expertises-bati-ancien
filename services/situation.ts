import { fetchGraphQL } from "../lib/graphql-client";
import type { ExpertiseImage } from "./expertise";

export type Situation = {
  id: string;
  databaseId: number;
  title: string;
  slug: string;
  uri: string;
  /** Date de dernière modification (ISO), pour le sitemap */
  modified: string | null;
  excerpt: string | null;
  content: string | null;
  /** SCF « Nom » (situation_name) */
  name: string | null;
  /** SCF « Description courte » (situation_short_description) */
  shortDescription: string | null;
  /** SCF « Description longue » (situation_long_description), texte brut multiligne */
  longDescription: string | null;
  /** SCF « Image » (situation_image), à défaut l'image mise en avant */
  image: ExpertiseImage | null;
};

type RawImageNode = {
  sourceUrl: string;
  altText: string | null;
  mediaDetails: { width: number | null; height: number | null } | null;
};

// Groupe SCF « Situation » exposé sous `situationFields` dans WPGraphQL.
type RawSituationFields = {
  situationName: string | null;
  situationShortDescription: string | null;
  situationLongDescription: string | null;
  situationImage: { node: RawImageNode | null } | null;
};

type RawSituation = Omit<
  Situation,
  "name" | "shortDescription" | "longDescription" | "image"
> & {
  situationFields: RawSituationFields | null;
  featuredImage: { node: RawImageNode | null } | null;
};

type PageInfo = { hasNextPage: boolean; endCursor: string | null };

const IMAGE_FIELDS = `
  node {
    sourceUrl
    altText
    mediaDetails {
      width
      height
    }
  }
`;

const SITUATION_FIELDS = `
  id
  databaseId
  title
  slug
  uri
  modified
  excerpt
  content
  situationFields {
    situationName
    situationShortDescription
    situationLongDescription
    situationImage {
      ${IMAGE_FIELDS}
    }
  }
  featuredImage {
    ${IMAGE_FIELDS}
  }
`;

// WPGraphQL plafonne `first` à 100 : on pagine pour tout récupérer.
const ALL_SITUATIONS_QUERY = `
  query AllSituations($after: String) {
    situations(
      first: 100
      after: $after
      where: { orderby: [{ field: MENU_ORDER, order: ASC }, { field: DATE, order: ASC }] }
    ) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        ${SITUATION_FIELDS}
      }
    }
  }
`;

const SITUATION_BY_SLUG_QUERY = `
  query SituationBySlug($slug: ID!) {
    situation(id: $slug, idType: SLUG) {
      ${SITUATION_FIELDS}
    }
  }
`;

function clean(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function toImage(node: RawImageNode | null | undefined): ExpertiseImage | null {
  return node?.sourceUrl
    ? {
        sourceUrl: node.sourceUrl,
        altText: node.altText,
        width: node.mediaDetails?.width ?? null,
        height: node.mediaDetails?.height ?? null,
      }
    : null;
}

function normalizeSituation(raw: RawSituation): Situation {
  const { situationFields: fields, featuredImage, ...rest } = raw;
  return {
    ...rest,
    name: clean(fields?.situationName),
    shortDescription: clean(fields?.situationShortDescription),
    longDescription: clean(fields?.situationLongDescription),
    image: toImage(fields?.situationImage?.node) ?? toImage(featuredImage?.node),
  };
}

export async function getAllSituations(): Promise<Situation[]> {
  const situations: Situation[] = [];
  let after: string | null = null;

  do {
    const data: {
      situations: { pageInfo: PageInfo; nodes: RawSituation[] };
    } = await fetchGraphQL(ALL_SITUATIONS_QUERY, { after });

    situations.push(...data.situations.nodes.map(normalizeSituation));
    after = data.situations.pageInfo.hasNextPage
      ? data.situations.pageInfo.endCursor
      : null;
  } while (after);

  return situations;
}

export async function getSituationBySlug(
  slug: string,
): Promise<Situation | null> {
  const data = await fetchGraphQL<{ situation: RawSituation | null }>(
    SITUATION_BY_SLUG_QUERY,
    { slug },
  );
  return data.situation ? normalizeSituation(data.situation) : null;
}
