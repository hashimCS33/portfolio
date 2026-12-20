import type { Locale } from "./locale";
import { school } from "../content/more-projects";

export const home = {
  en: {
    role: ["Software", "Developer"],
    intro: "I’m",
    description: ", a .NET backend developer. I design APIs and databases, then build the web and mobile apps that use them.",
    expertise: ["Technical", "expertise"],
    about: "I’m Hashim, a Software Developer and Computer Science graduate based in Najaf, Iraq.",
    approach: "I’m drawn to the moments when two requests collide. A customer retries a sale after a timeout. Two members book the last spot in a class. Those are the situations I design for when I’m building an API, choosing transaction boundaries or writing a test.",
    school,
  },
  ar: {
    role: ["مطوّر", "برمجيات"],
    intro: "أنا",
    description: "، أستخدم ‎.NET لتطوير الأنظمة الخلفية. أصمّم واجهات البرمجة وقواعد البيانات وأبني تطبيقات الويب والجوّال التي تعتمد عليها.",
    expertise: ["خبراتي", "التقنية"],
    about: "أنا هاشم، مطوّر برمجيات وخرّيج علوم الحاسوب، أقيم في النجف بالعراق.",
    approach: "يهمّني ما يحدث حين يصل طلبان في اللحظة نفسها. قد يعيد عميل إرسال طلب بيع بعد انتهاء مهلة الاتصال، أو يحاول عضوان حجز المقعد الأخير في حصّة رياضية. أضع هذه الحالات في الحسبان عند تصميم واجهات البرمجة وتحديد حدود المعاملات وكتابة الاختبارات.",
    school: {
      ...school,
      name: "نظام إدارة المدارس",
      category: "واجهة برمجة لسجلّات الطلاب",
      intro: "واجهة REST لإضافة الطلاب وعرض السجلّات والبحث عن طالب بعينه. يوضّح المشروع كيف تفصل المعمارية النظيفة بين معالجة الطلبات وتخزين البيانات.",
      sections: [
        { title: "من نقطة النهاية إلى الاستعلام", body: "يرسل متحكّم الطلاب استعلامات العرض والبحث عبر MediatR. تستعين معالجات الاستعلام بخدمة الطلاب وتحوّل النتائج إلى نماذج الاستجابة، بينما يتولّى مستودع يعتمد على EF Core الوصول إلى قاعدة البيانات." },
        { title: "التحقّق من بيانات الطالب", body: "يسلك أمر إضافة طالب مسارًا مستقلًا للكتابة. تطبّق طبقة التحقّق قواعد FluentValidation على الاسم والعنوان ورقم الهاتف والقسم. وقبل وصول الطلب إلى المعالج، تتحقّق قاعدة غير متزامنة من وجود الاسم مسبقًا." },
      ],
    },
  },
} satisfies Record<Locale, object>;
