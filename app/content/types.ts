export type Platform = "web" | "mobile";

export type Screenshot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ScreenshotGroup = {
  title: string;
  shots: Screenshot[];
};

export type TextBlock = { title: string; body: string };

export type Workflow = {
  title: string;
  steps: { label: string; detail: string }[];
};

export type ExternalLink = { path: string; title: string };

/** A shorter case study, shown in a dialog (used for projects without screenshots). */
export type CaseStudy = {
  id: string;
  name: string;
  category: string;
  repository: string;
  stack: string[];
  intro: string;
  sections: TextBlock[];
  workflow?: Workflow;
  report?: ExternalLink;
};

/** A featured project with its own page and screenshot gallery. */
export type FeaturedProject = {
  slug: "tradecore" | "fooda" | "taskflow" | "gym-management";
  name: string;
  category: string;
  platform: Platform;
  /** Accent colour used on the project's page and card. */
  accent: string;
  /** Product description for the cover, followed by the full engineering summary. */
  pitch: string;
  summary: string;
  /** One verified engineering result for the project index. */
  proof: string;
  /** Main technologies, shown on the card and in the page header. */
  stack: string[];
  stackGroups: { label: string; items: string[] }[];
  repository: string;
  report?: ExternalLink;
  overview: { problem: string; purpose: string; audience: string };
  /** How the screenshots were produced, so a local demo is never mistaken for a hosted product. */
  context: string;
  cover: Screenshot;
  /** Screens arranged in the mobile cover. */
  phones?: [Screenshot, Screenshot, Screenshot];
  gallery: ScreenshotGroup[];
  features: TextBlock[];
  /** What works end to end, and what is interface only in this build. */
  scope?: { implemented: string[]; interfaceOnly: string[] };
  workflow?: Workflow;
  highlights: TextBlock[];
  testing: {
    summary: string;
    results?: { value: string; label: string }[];
  };
};
