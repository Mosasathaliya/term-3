
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gamepad2, Video, FileText, BookHeart, CheckCircle2 } from "lucide-react";
import { CardGame, Word } from "@/components/card-game";
import { VideoPlayer } from "@/components/video-player";
import { TestPaper } from "@/components/test-paper";
import { generateTest, TestOutput } from "@/ai/flows/test-flow";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StoryMotivationGame, StoryData } from "@/components/story-motivation-game";
import { useLocalStorage } from "@/hooks/use-local-storage";

export default function DashboardPage() {
  const [testPapers, setTestPapers] = useLocalStorage<TestOutput[]>("testPapers", []);
  const [isGeneratingTest, setIsGeneratingTest] = React.useState(false);
  const [selectedTest, setSelectedTest] = React.useState<TestOutput | null>(null);
  const [isTestListOpen, setIsTestListOpen] = React.useState(false);
  const [isTestTakerOpen, setIsTestTakerOpen] = React.useState(false);
  const { toast } = useToast();

  // State for progress tracking
  const [cardGameTestsCompleted, setCardGameTestsCompleted] = useLocalStorage("cardGameTestsCompleted", 0);
  const [storyLessonsCompleted, setStoryLessonsCompleted] = useLocalStorage("storyLessonsCompleted", 0);

  // State for storing generated content
  const [viewedWords, setViewedWords] = useLocalStorage<Word[]>("viewedWords", []);
  const [generatedStories, setGeneratedStories] = useLocalStorage<StoryData[]>("generatedStories", []);


  const handleGenerateTest = async (words: Word[]) => {
    setIsGeneratingTest(true);
    toast({
      title: "جاري إنشاء الاختبار...",
      description: "سيظهر اختبارك الجديد هنا قريبا.",
    });
    try {
      const result = await generateTest({ words });
      setTestPapers(prev => [...prev, result]);
      setCardGameTestsCompleted(prev => prev + 1); // Increment progress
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

  const handleNewStory = (story: StoryData) => {
    setGeneratedStories(prev => [...prev, story]);
    setStoryLessonsCompleted(prev => prev + 1);
  };

  const handleNewWords = (words: Word[]) => {
     setViewedWords(prev => {
        const newWords = words.filter(word => !prev.find(p => p.term === word.term));
        return [...prev, ...newWords];
     });
  }

  const openTest = (test: TestOutput) => {
    setSelectedTest(test);
    setIsTestTakerOpen(true);
    setIsTestListOpen(false); // Close the list when a test is opened
  };
  
  const handleTestSubmit = () => {
    setIsTestTakerOpen(false);
    // Optional: could remove the completed test from the list here
  }


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-center">لوحة التحكم</h1>

      {/* Video Player */}
      <Card className="bg-card/50 backdrop-blur-sm">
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
      
      {/* Test Papers Box */}
      <Dialog open={isTestListOpen} onOpenChange={setIsTestListOpen}>
        <DialogTrigger asChild>
          <Card className="bg-card/50 backdrop-blur-sm hover:bg-card/70 cursor-pointer transition-colors group">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <FileText className="h-8 w-8 text-accent group-hover:scale-110 transition-transform" />
                  <div>
                    <CardTitle>أوراق الاختبار</CardTitle>
                    <CardDescription>اختبر معرفتك بالكلمات التي درستها. يتم حفظ الاختبارات هنا.</CardDescription>
                  </div>
                </div>
                {testPapers.length > 0 && (
                  <Badge variant="destructive" className="animate-pulse">
                    {testPapers.length}
                  </Badge>
                )}
              </div>
            </CardHeader>
          </Card>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>اختر اختبارًا</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
            {testPapers.length > 0 ? (
              testPapers.map((test, index) => (
                <Button key={index} variant="outline" className="h-20 text-lg" onClick={() => openTest(test)}>
                  اختبار اللعبة {index + 1}
                </Button>
              ))
            ) : (
              <p className="text-muted-foreground col-span-full text-center">لا توجد اختبارات متاحة بعد.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Card Game */}
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Gamepad2 className="h-8 w-8 text-accent" />
            <div>
              <CardTitle className="flex items-center gap-2">
                لعبة البطاقات
                {cardGameTestsCompleted >= 8 && <CheckCircle2 className="h-5 w-5 text-green-500" />}
              </CardTitle>
              <CardDescription>
                مراجعة المفردات الخاصة بك مع البطاقات التعليمية التفاعلية. ({cardGameTestsCompleted}/8)
                </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <CardGame onGenerateTest={handleGenerateTest} isGeneratingTest={isGeneratingTest} onNewWords={handleNewWords} />
        </CardContent>
      </Card>

      {/* Story Motivation Game */}
       <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-4">
              <BookHeart className="h-8 w-8 text-accent" />
              <div>
                <CardTitle className="flex items-center gap-2">
                    لعبة القصة التحفيزية
                    {storyLessonsCompleted >= 25 && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                </CardTitle>
                <CardDescription>
                    عزز فهمك للقواعد من خلال قصة تفاعلية. ({storyLessonsCompleted}/25)
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <StoryMotivationGame 
                onTestGenerated={(newTest) => setTestPapers(prev => [...prev, newTest])}
                onStoryGenerated={handleNewStory}
            />
          </CardContent>
        </Card>
      
      {/* Dialog for Taking a specific test */}
      <Dialog open={isTestTakerOpen} onOpenChange={setIsTestTakerOpen}>
          <DialogContent className="max-w-2xl">
              <DialogHeader>
                  <DialogTitle>الاختبار</DialogTitle>
              </DialogHeader>
              {selectedTest && (
                <div className="p-4">
                   <TestPaper testData={selectedTest} onTestSubmit={handleTestSubmit} />
                </div>
              )}
          </DialogContent>
      </Dialog>

    </div>
  );
}

    