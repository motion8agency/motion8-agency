import { AI_AUTOMATION_DETAILS } from "./ai-automation";
import { DIGITAL_MARKETING_DETAILS } from "./digital-marketing";
import { SOFTWARE_DEVELOPMENT_DETAILS } from "./software-development";
import * as consultingA from "../consulting/phase2-a";
import * as consultingB from "../consulting/phase2-b";
import type { ServiceDetail } from "./types";

export type { ServiceDetail } from "./types";

const ALL: Record<string, ServiceDetail> = {
  ...DIGITAL_MARKETING_DETAILS,
  ...SOFTWARE_DEVELOPMENT_DETAILS,
  ...AI_AUTOMATION_DETAILS,
  ...consultingA.details,
  ...consultingB.details,
};

export function getServiceDetail(pillarSlug: string, serviceSlug: string): ServiceDetail | undefined {
  return ALL[`${pillarSlug}/${serviceSlug}`];
}
