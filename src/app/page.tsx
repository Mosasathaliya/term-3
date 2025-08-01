
"use client";

import ScrollStack, { ScrollStackCard } from "@/components/scroll-stack";

const sampleCards: ScrollStackCard[] = [
    {
        title: "أساسيات التصميم",
        subtitle: "تعلم المبادئ الأساسية للتصميم الجرافيكي.",
        badge: "مبتدئ",
        backgroundImage: "https://placehold.co/1200x800.png",
        "data-ai-hint": "design"
    },
    {
        title: "البرمجة بلغة بايثون",
        subtitle: "من الصفر إلى الاحتراف في لغة بايثون.",
        badge: "متوسط",
        backgroundImage: "https://placehold.co/1200x800.png",
        "data-ai-hint": "python code"
    },
    {
        title: "التسويق الرقمي المتقدم",
        subtitle: "استراتيجيات حديثة للوصول إلى جمهورك المستهدف.",
        badge: "متقدم",
        backgroundImage: "https://placehold.co/1200x800.png",
        "data-ai-hint": "digital marketing"
    },
    {
        title: "إدارة المشاريع",
        subtitle: "أفضل الممارسات لقيادة المشاريع الناجحة.",
        backgroundImage: "https://placehold.co/1200x800.png",
        "data-ai-hint": "project management"
    },
];


export default function Home() {
  return (
    <div className="h-[calc(100vh-theme(spacing.24))] flex flex-col">
      <h1 className="text-3xl font-bold tracking-tight mb-4">لوحة القيادة</h1>
      <div className="flex-1">
        <ScrollStack cards={sampleCards} backgroundColor="bg-transparent" />
      </div>
    </div>
  );
}
