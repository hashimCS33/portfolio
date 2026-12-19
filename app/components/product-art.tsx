import Image from "next/image";
import { ViewTransition } from "react";
import type { FeaturedProject } from "../content/types";
import { ScreenshotFrame } from "./screenshot-frame";
import invoice from "../../public/art/invoice.webp";
import stock from "../../public/art/stock.webp";
import queue from "../../public/art/queue.webp";
import assignment from "../../public/art/assignment.webp";
import schedule from "../../public/art/schedule.webp";
import attendance from "../../public/art/attendance.webp";
import checkIn from "../../public/art/check-in.webp";

type ArtProps = { project: FeaturedProject; expanded?: boolean };

/** The cutouts keep their original pixels and can move independently on small screens. */
function Layers({ project, expanded }: ArtProps) {
  if (project.phones) {
    return project.phones.map(shot => (
      <ScreenshotFrame key={shot.src} shot={shot} platform="mobile" eager={expanded}
        sizes="(max-width: 767px) 30vw, (max-width: 1300px) 18vw, 270px" />
    ));
  }
  const loading = expanded ? "eager" : "lazy";
  switch (project.slug) {
    case "tradecore":
      return (
        <>
          <ScreenshotFrame shot={project.cover} platform="web" eager
            sizes={expanded ? "(max-width: 767px) 90vw, (max-width: 1500px) 60vw, 910px" : "(max-width: 767px) 86vw, (max-width: 1500px) 48vw, 710px"} />
          <Image className="invoice" src={invoice} alt="Printed invoice" unoptimized loading={loading} />
          {expanded && <Image className="stock" src={stock} alt="Warehouse stock distribution" unoptimized loading="eager" />}
        </>
      );
    case "taskflow":
      return (
        <>
          <Image className="queue" src={queue} alt="Admin task queue and filters" unoptimized loading={loading} />
          <Image className="assignment" src={assignment} alt="Reassigning a task" unoptimized loading={loading} />
        </>
      );
    case "gym-management":
      return (
        <>
          <Image className="schedule" src={schedule} alt="Class schedule and remaining seats" unoptimized loading={loading} />
          {expanded && <Image className="attendance" src={attendance} alt="Coach attendance records" unoptimized loading="eager" />}
          <Image className="check-in" src={checkIn} alt="Front desk check-in confirmation" unoptimized loading={loading} />
        </>
      );
  }
}

export function ProductArt({ project, expanded = false }: ArtProps) {
  return (
    <ViewTransition name={"cover-" + project.slug} share="morph" default="none">
      <span className="product-art" aria-hidden="true">
        <span className="composition">
          <Layers project={project} expanded={expanded} />
        </span>
      </span>
    </ViewTransition>
  );
}
