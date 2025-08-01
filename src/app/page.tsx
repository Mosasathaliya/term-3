
"use client";

import ScrollStack, { ScrollStackCard } from "@/components/scroll-stack";
import { useState } from "react";
import { motion } from "framer-motion";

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
  const [showCards, setShowCards] = useState(false);

  return (
    <div className="h-[calc(100vh-theme(spacing.24))] flex flex-col">
      <h1 className="text-3xl font-bold tracking-tight mb-4">لوحة القيادة</h1>
      <div className="flex-1 flex items-center justify-center">
        {showCards ? (
          <ScrollStack cards={sampleCards} backgroundColor="bg-transparent" />
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full max-w-5xl max-h-[500px] rounded-2xl bg-card/50 backdrop-blur-sm shadow-2xl flex items-center justify-center cursor-pointer"
            onClick={() => setShowCards(true)}
          >
            <div className="text-center p-8">
                <h2 className="text-2xl font-bold text-primary-foreground mb-2">ابدأ رحلتك التعليمية</h2>
                <p className="text-muted-foreground">انقر هنا لعرض الدورات المتاحة</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
