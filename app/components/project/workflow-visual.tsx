import Image, { type StaticImageData } from "next/image";
import { Expand } from "lucide-react";
import transfer from "../../../public/art/transfer.webp";
import status from "../../../public/art/status.webp";
import booking from "../../../public/art/booking.webp";
import type { FeaturedProject } from "../../content/types";
import { ScreenshotButton } from "../gallery/gallery-provider";

const examples: Record<FeaturedProject["slug"], { file: string; crop?: StaticImageData }> = {
  tradecore: { file: "15-warehouse-stock-transfer", crop: transfer },
  fooda: { file: "05-categories-classic-adam" },
  taskflow: { file: "10-task-details", crop: status },
  "gym-management": { file: "22-class-booking-confirmed", crop: booking },
};

export function WorkflowVisual({ project }: { project: FeaturedProject }) {
  const { file, crop } = examples[project.slug];
  const shots = [project.cover, ...project.gallery.flatMap(group => group.shots)];
  const index = shots.findIndex(shot => shot.src.endsWith("/" + file + ".webp"));
  const shot = shots[index];
  if (!shot) throw new Error("Missing workflow screenshot for " + project.slug);

  return (
    <ScreenshotButton className="workflow-visual" index={index} caption={shot.caption}>
      {crop ? (
        <Image src={crop} alt={shot.alt} unoptimized />
      ) : (
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="145px" quality={85} />
      )}
      <span className="expand-hint" aria-hidden><Expand size={16} /></span>
    </ScreenshotButton>
  );
}
