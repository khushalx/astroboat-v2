import { publishedGuides } from "@/lib/guides";
import { searchDestinations, type SearchIndexItem } from "@/lib/search-destinations";

export const searchIndex: SearchIndexItem[] = [
  ...searchDestinations,
  ...publishedGuides.map((guide): SearchIndexItem => ({
    title: guide.title,
    description: guide.description,
    url: `/guides/${guide.slug}`,
    kind: "Guide",
    keywords: [guide.category, ...guide.tags]
  }))
];
