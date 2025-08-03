
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gamepad2, Video, FileText } from "lucide-react";
import { CardGame, Word } from "@/components/card-game";
import { VideoPlayer } from "@/components/video-player";
import { TestPaper } from "@/components/test-paper";
import { generateTest, TestOutput } from "@/ai/flows/test-flow";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const [testData, setTestData] = React.useState<TestOutput | null>(null);
  const [isGeneratingTest, setIsGeneratingTest] = React.useState(false);
  const { toast } = useToast();

  const handleGenerateTest = async (words: Word[]) => {
    setIsGeneratingTest(true);
    setTestData(null);
    toast({
        title: "جاري إنشاء الاختبار...",
        description: "سيظهر اختبارك الجديد هنا قريبا.",
    });
    try {
      const result = await generateTest({ words });
      setTestData(result);
      toast({
        title: "الاختبار جاهز!",
        description: "تم إنشاء اختبارك. حظا سعيدا!",
      });
    } catch (error) {
      console.error("Test generation failed:", error);
       toast({
        variant: "destructive",
        title: "خطأ في إنشاء الاختبار",
        description: "فشل في إنشاء الاختبار. الرجاء المحاولة مرة أخرى.",
      });
    } finally {
      setIsGeneratingTest(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Gamepad2 className="h-8 w-8 text-accent" />
              <div>
                <CardTitle>لعبة البطاقات</CardTitle>
                <CardDescription>مراجعة المفردات الخاصة بك مع البطاقات التعليمية التفاعلية.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CardGame onGenerateTest={handleGenerateTest} isGeneratingTest={isGeneratingTest} />
          </CardContent>
        </Card>
        
        {testData && (
          <Card className="bg-card/50 backdrop-blur-sm lg:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-4">
                <FileText className="h-8 w-8 text-accent" />
                <div>
                  <CardTitle>ورقة الاختبار</CardTitle>
                  <CardDescription>اختبر معرفتك بالكلمات العشر الأخيرة التي درستها.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
                <TestPaper testData={testData} />
            </CardContent>
          </Card>
        )}

        <Card className="bg-card/50 backdrop-blur-sm md:col-span-2 lg:col-span-3">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Video className="h-8 w-8 text-accent" />
              <div>
                <CardTitle>تعلم الفيديو</CardTitle>
                <CardDescription>شاهد الدروس وتتبع تقدمك.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <VideoPlayer />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
