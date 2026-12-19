import { ArrowUp } from "lucide-react";
import { ChannelLinks } from "./community";
import { GitHubIcon } from "../common";
import { email, github } from "../content/site";

/** Page footer. `top` is the id of the element the "Back to top" link scrolls to. */
export function SiteFooter({ top }: { top: string }) {
  return (
    <footer className="page-width flex items-center justify-between">
      <span>© {new Date().getFullYear()} Hashim · Software Developer · Najaf, Iraq</span>
      <nav aria-label="Footer" className="flex flex-wrap items-center">
        <a href={"mailto:" + email}>Email</a>
        <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><GitHubIcon size={16} />GitHub</a>
        <ChannelLinks compact />
        <a className="icon-button" href={"#" + top} aria-label="Back to top"><ArrowUp size={16} /></a>
      </nav>
    </footer>
  );
}
