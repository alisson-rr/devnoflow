import type { ProjetoLayoutProps } from "@/components/ProjetoLayout";
import { highlightCaseTranslations } from "./highlight-case-translations";
import { secondaryCaseTranslations } from "./secondary-case-translations";

export const translatedCases: Record<string, Record<"en" | "es", ProjetoLayoutProps> | undefined> = {
  ...highlightCaseTranslations,
  ...secondaryCaseTranslations,
};

export const projectCaseSlugs = ["avance-kids", "fixwear", ...Object.keys(translatedCases)];
