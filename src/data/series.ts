/**
 * Article series. A post joins one by setting `series: <id>` and
 * `seriesPosition: <n>` in its frontmatter.
 *
 * Used to render the series table of contents on every episode and to emit
 * `isPartOf` (CreativeWorkSeries) + `position` in the article JSON-LD.
 */
export interface Series {
  name: string;
  description: string;
  lang: "fr" | "en";
  /** Prefix stripped from episode titles to build the short TOC labels. */
  titlePrefix?: string;
}

export const series = {
  "engineering-manager": {
    name: "Engineering manager",
    description:
      "Série de retours d'expérience sur le métier d'engineering manager : rôle et posture, 1:1, objectifs, métriques, recrutement, organisation de l'équipe.",
    lang: "fr",
    titlePrefix: "Engineering manager : ",
  },
} as const satisfies Record<string, Series>;

export type SeriesId = keyof typeof series;

export const seriesIds = Object.keys(series) as [SeriesId, ...SeriesId[]];

/** Short label for an episode: its title without the series prefix. */
export function episodeLabel(title: string, s: Series): string {
  const prefix = s.titlePrefix;
  if (!prefix || !title.toLowerCase().startsWith(prefix.toLowerCase())) return title;
  const rest = title.slice(prefix.length);
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}
