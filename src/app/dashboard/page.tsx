
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gamepad2, Video, FileText } from "lucide-react";
import { CardGame, Word } from "@/components/card-game";
import { VideoPlayer } from "@/components/video-player";
import { TestPaper } from "@/components/test-paper";
import { generateTest, TestOutput } from "@/ai/flows/test-flow";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function DashboardPage() {
  const [testPapers, setTestPapers] = React.useState<TestOutput[]>([]);
  const [isGeneratingTest, setIsGeneratingTest] = React.useState(false);
  const { toast } = useToast();

  const handleGenerateTest = async (words: Word[]) => {
    setIsGeneratingTest(true);
    toast({
        title: "جاري إنشاء الاختبار...",
        description: "سيظهر اختبارك الجديد هنا قريبا.",
    });
    try {
      const result = await generateTest({ words });
      setTestPapers(prevTestPapers => [...prevTestPapers, result]);
      toast({
        title: "الاختبار جاهز!",
        description: "تمت إضافة اختبار جديد إلى أوراق الاختبار الخاصة بك.",
      });
    } catch (error) {
      console.error("Test generation failed:", error);
       toast({
        variant: "destructive",
        title: "خطأ في إنشاء الاختبار",
        description: "لقد أجريت عددا كبيرا جدا من الطلبات بسرعة كبيرة. يرجى الانتظار لحظة قبل المحاولة مرة أخرى.",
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
        
        {testPapers.length > 0 && (
          <Card className="bg-card/50 backdrop-blur-sm lg:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-4">
                <FileText className="h-8 w-8 text-accent" />
                <div>
                  <CardTitle>أوراق الاختبار</CardTitle>
                  <CardDescription>اختبر معرفتك بالكلمات التي درستها. يتم حفظ الاختبارات هنا.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {testPapers.map((testData, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger>الاختبار {index + 1}</AccordionTrigger>
                            <AccordionContent>
                                <TestPaper testData={testData} />
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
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
