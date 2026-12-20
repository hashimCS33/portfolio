import type { FeaturedProject, Screenshot } from "../../content/types";

type Copy = Pick<FeaturedProject, "category" | "pitch" | "summary" | "proof" | "overview" | "features" | "scope" | "workflow" | "highlights"> & {
  report: string;
  context?: string;
  groups: string[];
  screens: Record<string, [alt: string, caption: string]>;
  testing: string;
  results?: string[];
};

const terms: Record<string, string> = {
  Backend: "الخادم", Frontend: "الواجهة الأمامية", Data: "البيانات", Testing: "الاختبارات",
  Architecture: "المعمارية", Interface: "واجهة المستخدم", Mobile: "تطبيق الجوّال",
  Security: "الأمان", Tooling: "الأدوات", Application: "التطبيق",
  "ASP.NET Core integration tests": "اختبارات التكامل مع ASP.NET Core",
  "JWT bearer tokens": "رموز وصول من نوع JWT",
  "Customer and Admin roles": "دورا العميل والمسؤول",
  "Zod validation": "التحقق من صحة المدخلات باستخدام Zod",
  "Argon2 password hashing": "تجزئة كلمات المرور باستخدام Argon2",
  "Role and ownership checks": "التحقق من الدور وملكية البيانات",
  "Concurrency test suites": "مجموعات اختبارات التزامن",
  "Razor views": "واجهات Razor",
  "Vertical slice CQRS": "تطبيق CQRS وفق شرائح رأسية",
};

export function localize(base: FeaturedProject, copy: Copy): FeaturedProject {
  const { groups, screens, report, testing, results = [], ...prose } = copy;
  // The capture number follows the image across the cover, phone mockups and gallery.
  function translateShot(image: Screenshot): Screenshot {
    const id = image.src.slice(image.src.lastIndexOf("/") + 1).split("-")[0];
    if (!screens[id]) throw new Error("Missing Arabic caption for " + image.src);
    const [alt, caption] = screens[id];
    return { ...image, alt, caption };
  }
  if (groups.length !== base.gallery.length || results.length !== (base.testing.results?.length ?? 0)) {
    throw new Error("Incomplete Arabic project copy for " + base.slug);
  }
  return {
    ...base,
    ...prose,
    context: copy.context ?? "التُقطت هذه الصور أثناء تشغيل التطبيق محليًا. المشروع شخصي وغير متاح للاستخدام العام على الإنترنت.",
    report: base.report && { ...base.report, title: report },
    cover: translateShot(base.cover),
    phones: base.phones?.map(translateShot) as FeaturedProject["phones"],
    gallery: base.gallery.map(({ shots }, i) => ({ title: groups[i], shots: shots.map(translateShot) })),
    stackGroups: base.stackGroups.map(({ label, items }) => ({
      label: terms[label], items: items.map(item => terms[item] ?? item),
    })),
    testing: {
      summary: testing,
      results: base.testing.results?.map(({ value }, i) => ({ value, label: results[i] })),
    },
  };
}
