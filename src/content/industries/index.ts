import * as a from "./group-a";
import * as b from "./group-b";
import * as c from "./group-c";
import * as d from "./group-d";
import type { IndustryPage } from "./types";

export type { IndustryPage, IndustryUseCase } from "./types";

export const INDUSTRIES: IndustryPage[] = [
  ...a.industries,
  ...b.industries,
  ...c.industries,
  ...d.industries,
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
