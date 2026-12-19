import { fooda } from "./fooda";
import { gymManagement } from "./gym-management";
import { taskflow } from "./taskflow";
import { tradecore } from "./tradecore";

/** Featured projects in the order they appear on the home page. */
export const featuredProjects = [tradecore, fooda, taskflow, gymManagement];

export function getProject(slug: string) {
  return featuredProjects.find(project => project.slug === slug);
}

/** The projects before and after the given one, wrapping around the list. */
export function getAdjacentProjects(slug: string) {
  const index = featuredProjects.findIndex(project => project.slug === slug);
  const count = featuredProjects.length;
  return {
    previous: featuredProjects[(index - 1 + count) % count],
    next: featuredProjects[(index + 1) % count],
  };
}
