
"use client";

import ScrollStack, { ScrollStackCard } from "@/components/scroll-stack";

const sampleCards: ScrollStackCard[] = [
    {
        title: "أساسيات التصميم",
        subtitle: "تعلم المبادئ الأساسية للتصميم الجرافيكي.",
        badge: "مبتدئ",
        color: "#0f4c5c",
        "data-ai-hint": "design"
    },
    {
        title: "البرمجة بلغة بايثون",
        subtitle: "من الصفر إلى الاحتراف في لغة بايثون.",
        badge: "متوسط",
        color: "#e36414",
        "data-ai-hint": "python code"
    },
    {
        title: "التسويق الرقمي المتقدم",
        subtitle: "استراتيجيات حديثة للوصول إلى جمهورك المستهدف.",
        badge: "متقدم",
        color: "#0077b6",
        "data-ai-hint": "digital marketing"
    },
    {
        title: "إدارة المشاريع",
        subtitle: "أفضل الممارسات لقيادة المشاريع الناجحة.",
        color: "#fb8500",
        "data-ai-hint": "project management"
    },
    {
        title: "اختبار للتواصل",
        subtitle: "اختبر معلوماتك وتواصل معنا.",
        badge: "اختبار",
        color: "#588157",
        "data-ai-hint": "contact test"
    },
];


export default function Home() {
  return (
    <div className="h-[calc(100vh-theme(spacing.24))] flex flex-col">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">لوحة القيادة</h1>
      </div>
      <div className="flex-1 flex items-center justify-center mt-4">
          <ScrollStack cards={sampleCards} backgroundColor="bg-transparent" />
      </div>
    </div>
  );
}
