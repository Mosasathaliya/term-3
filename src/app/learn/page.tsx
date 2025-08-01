
"use client";

import ScrollStack, { ScrollStackCard } from "@/components/scroll-stack";

const sampleCards: ScrollStackCard[] = [
    {
        title: "أساسيات التصميم",
        subtitle: "تعلم المبادئ الأساسية للتصميم الجرافيكي.",
        badge: "مبتدئ",
        backgroundImage: "https://placehold.co/1200x800.png?text=Design",
    },
    {
        title: "البرمجة بلغة بايثون",
        subtitle: "من الصفر إلى الاحتراف في لغة بايثون.",
        badge: "متوسط",
        backgroundImage: "https://placehold.co/1200x800.png?text=Python",
    },
    {
        title: "التسويق الرقمي المتقدم",
        subtitle: "استراتيجيات حديثة للوصول إلى جمهورك المستهدف.",
        badge: "متقدم",
        backgroundImage: "https://placehold.co/1200x800.png?text=Marketing",
    },
    {
        title: "إدارة المشاريع",
        subtitle: "أفضل الممارسات لقيادة المشاريع الناجحة.",
        backgroundImage: "https://placehold.co/1200x800.png?text=Projects",
    },
];


export default function LearnPage() {
  return (
    <div className="h-[calc(100vh-theme(spacing.24))]">
        <h1 className="text-3xl font-bold tracking-tight mb-4">تعلم</h1>
        <ScrollStack cards={sampleCards} />
    </div>
  );
}
