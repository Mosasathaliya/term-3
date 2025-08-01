
"use client";

import ScrollStack, { ScrollStackCard } from "@/components/scroll-stack";

const sampleCards: ScrollStackCard[] = [
    {
        title: "أساسيات التصميم",
        subtitle: "تعلم المبادئ الأساسية للتصميم الجرافيكي.",
        badge: "مبتدئ",
        color: "#8B0000",
        "data-ai-hint": "design"
    },
    {
        title: "البرمجة بلغة بايثون",
        subtitle: "من الصفر إلى الاحتراف في لغة بايثون.",
        badge: "متوسط",
        color: "#FA8072",
        "data-ai-hint": "python code"
    },
    {
        title: "التسويق الرقمي المتقدم",
        subtitle: "استراتيجيات حديثة للوصول إلى جمهورك المستهدف.",
        badge: "متقدم",
        color: "#B22222",
        "data-ai-hint": "digital marketing"
    },
    {
        title: "إدارة المشاريع",
        subtitle: "أفضل الممارسات لقيادة المشاريع الناجحة.",
        color: "#DC143C",
        "data-ai-hint": "project management"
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
