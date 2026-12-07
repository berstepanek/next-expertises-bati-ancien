/* eslint-disable @typescript-eslint/no-explicit-any */
import { cache } from "react";
import { fetchGraphQL } from "../lib/graphql-client";

const ALL_PAGES_QUERY = `
  query AllPages {
    pages(first: 100) {
      nodes {
        id
        title
        slug
        modified
        content
      }
    }
  }
`;

const PAGE_BY_SLUG_QUERY = `
  query PageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      title
      content
      slug
      modified
    }
  }
`;

// Recherche par slug (post_name) : utile quand l'URI de la page est captée
// par l'archive d'un CPT (ex. /expertises/), où `page(idType: URI)` renvoie null.
const PAGE_BY_NAME_QUERY = `
  query PageByName($name: String!) {
    pages(first: 1, where: { name: $name }) {
      nodes {
        id
        title
        content
        slug
        modified
      }
    }
  }
`;

export async function getAllPages() {
  const data = await fetchGraphQL<{ pages: { nodes: any[] } }>(ALL_PAGES_QUERY);
  return data.pages.nodes;
}

export const getPageBySlug = cache(async (slug: string) => {
  const data = await fetchGraphQL<{ page: any }>(PAGE_BY_SLUG_QUERY, { slug });
  return data.page;
});

export const getPageByName = cache(async (name: string) => {
  const data = await fetchGraphQL<{ pages: { nodes: any[] } }>(
    PAGE_BY_NAME_QUERY,
    { name },
  );
  return data.pages.nodes[0] ?? null;
});
