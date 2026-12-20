import type { Locale } from "../../i18n/locale";
import { foodaAr } from "../../i18n/ar/fooda";
import { gymManagementAr } from "../../i18n/ar/gym-management";
import { taskflowAr } from "../../i18n/ar/taskflow";
import { tradecoreAr } from "../../i18n/ar/tradecore";
import { fooda } from "./fooda";
import { gymManagement } from "./gym-management";
import { taskflow } from "./taskflow";
import { tradecore } from "./tradecore";

/** Featured projects in the order they appear on the home page. */
export const featuredProjects = [tradecore, fooda, taskflow, gymManagement];

const arabicProjects = [tradecoreAr, foodaAr, taskflowAr, gymManagementAr];

export function projectsFor(lang: Locale) {
  return lang === "ar" ? arabicProjects : featuredProjects;
}

export function getProject(slug: string, lang: Locale) {
  return projectsFor(lang).find(project => project.slug === slug);
}

/** The projects before and after the given one, wrapping around the list. */
export function getAdjacentProjects(slug: string, lang: Locale) {
  const projects = projectsFor(lang);
  const index = projects.findIndex(project => project.slug === slug);
  const count = projects.length;
  return {
    previous: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  };
}
