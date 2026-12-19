// Rebuild only the editorial cutouts. Each rectangle is measured on the
// original 1920 x 1080 capture. The gallery always uses the complete frame.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const crops = [
  ["transfer", "tradCore/15-warehouse-stock-transfer", 661, 332, 598, 416],
  ["status", "TaskMangemnt/10-task-details", 666, 143, 836, 444],
  ["booking", "Gym/22-class-booking-confirmed", 390, 144, 932, 522],
  ["invoice", "tradCore/07-sales-invoice-print-a4", 556, 278, 808, 524],
  ["stock", "tradCore/03-dashboard-overview", 43, 350, 678, 287],
  ["queue", "TaskMangemnt/03-dashboard-admin-overview", 407, 69, 1355, 839],
  ["assignment", "TaskMangemnt/13-task-assignment-quick-reassign", 646, 122, 876, 542],
  ["schedule", "Gym/20-member-class-schedule-next-day", 361, 0, 1198, 865],
  ["check-in", "Gym/10-front-desk-check-in-success", 604, 242, 768, 168],
  ["attendance", "Gym/16-coach-attendance-marked", 536, 271, 848, 477],
];

await mkdir("public/art", { recursive: true });
for (const [name, source, left, top, width, height] of crops) {
  await sharp("Portfolio-Images/" + source + ".png")
    .extract({ left, top, width, height })
    .webp({ quality: 94, smartSubsample: true, effort: 6 })
    .toFile("public/art/" + name + ".webp");
}
