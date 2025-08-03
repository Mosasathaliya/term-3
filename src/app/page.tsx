
"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Loader2, Sparkles, Languages, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { generateLessonDetails, LessonDetailsOutput } from "@/ai/flows/lesson-details-flow";
import { generateLessonTest, TestOutput } from "@/ai/flows/lesson-test-flow";
import { translateText } from "@/ai/flows/translate-flow";

// The complete curriculum data with Arabic translations.
const curriculumData = [
    {
        "module": "1",
        "title": "Advanced Grammar & Stylistic Precision",
        "titleAr": "القواعد المتقدمة والدقة الأسلوبية",
        "units": [
            {
                "unit": "1.1",
                "title": "Complex Syntax",
                "titleAr": "بناء الجملة المعقدة",
                "lessons": [
                    { "code": "1.1.1", "topic": "Subjunctive Mood", "topicAr": "صيغة الشرط" },
                    { "code": "1.1.2", "topic": "Inversion", "topicAr": "القلب" },
                    { "code": "1.1.3", "topic": "Ellipsis", "topicAr": "الحذف" }
                ]
            },
            {
                "unit": "1.2",
                "title": "Nuanced Tenses",
                "titleAr": "الأزمنة الدقيقة",
                "lessons": [
                    { "code": "1.2.1", "topic": "Future Perfect Continuous", "topicAr": "المستقبل التام المستمر" },
                    { "code": "1.2.2", "topic": "Past Modals", "topicAr": "أفعال المودال في الماضي" },
                    { "code": "1.2.3", "topic": "Narrative Tenses", "topicAr": "أزمنة السرد" }
                ]
            },
            {
                "unit": "1.3",
                "title": "Advanced Punctuation",
                "titleAr": "علامات الترقيم المتقدمة",
                "lessons": [
                    { "code": "1.3.1", "topic": "Semicolons vs. Em-Dashes", "topicAr": "الفاصلة المنقوطة مقابل الشرطة المطولة" },
                    { "code": "1.3.2", "topic": "Brackets for Asides", "topicAr": "الأقواس للمعلومات الجانبية" },
                    { "code": "1.3.3", "topic": "Avoiding Comma Splices", "topicAr": "تجنب لصق الجمل بالفاصلة" }
                ]
            }
        ]
    },
    {
        "module": "2",
        "title": "Academic & Professional Writing",
        "titleAr": "الكتابة الأكاديمية والمهنية",
        "units": [
            {
                "unit": "2.1",
                "title": "Research Writing",
                "titleAr": "كتابة البحث",
                "lessons": [
                    { "code": "2.1.1", "topic": "Thesis Crafting", "topicAr": "صياغة الأطروحة" },
                    { "code": "2.1.2", "topic": "Source Synthesis", "topicAr": "تركيب المصادر" },
                    { "code": "2.1.3", "topic": "APA/MLA Formatting", "topicAr": "تنسيق APA/MLA" }
                ]
            }
        ]
    }
];

type Lesson = { code: string; topic: string; topicAr: string; };

export default function LearnPage() {
    const { toast } = useToast();
    const [selectedLesson, setSelectedLesson] = React.useState<Lesson | null>(null);
    const [lessonDetails, setLessonDetails] = React.useState<LessonDetailsOutput | null>(null);
    const [isLoading, setIsLoading] = React.useState(false);
    const [isTranslating, setIsTranslating] = React.useState(false);
    const [translatedExplanation, setTranslatedExplanation] = React.useState<string | null>(null);
    
    const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>("completedLessons", []);
    const [testPapers, setTestPapers] = useLocalStorage<TestOutput[]>("testPapers", []);
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);


    const handleLessonClick = async (lesson: Lesson) => {
        if(completedLessons.includes(lesson.code)) {
            // If lesson is already completed, just show a message.
            toast({ title: "Lesson Already Completed", description: "You can review the content, but a new test will not be generated." });
        }
        setSelectedLesson(lesson);
        setIsLoading(true);
        setLessonDetails(null);
        setTranslatedExplanation(null);

        try {
            const details = await generateLessonDetails({ topic: lesson.topic });
            setLessonDetails(details);
        } catch (error) {
            console.error("Failed to generate lesson details:", error);
            toast({ variant: "destructive", title: "Error", description: "Could not generate the lesson content." });
            setSelectedLesson(null);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDialogClose = async () => {
        if (selectedLesson && !completedLessons.includes(selectedLesson.code)) {
            const updatedCompleted = [...completedLessons, selectedLesson.code];
            setCompletedLessons(updatedCompleted);
            toast({ title: `Lesson "${selectedLesson.topic}" completed!`, description: `Progress: ${updatedCompleted.length} lessons.` });

            if (updatedCompleted.length % 3 === 0 && updatedCompleted.length > 0) {
                toast({ title: "Milestone Reached!", description: "Generating a test for the last 3 lessons." });
                
                const allLessons = curriculumData.flatMap(m => m.units.flatMap(u => u.lessons));
                const lastThreeCodes = updatedCompleted.slice(-3);
                const lastThreeTopics = lastThreeCodes.map(code => {
                    return allLessons.find(l => l.code === code)?.topic;
                }).filter((topic): topic is string => !!topic);


                if (lastThreeTopics.length === 3) {
                    try {
                        const newTest = await generateLessonTest({ topics: lastThreeTopics });
                        setTestPapers(prev => [...prev, newTest]);
                        toast({ title: "New Test Ready!", description: "A test based on your last 3 lessons has been added to the dashboard." });
                    } catch (error) {
                        console.error("Failed to generate cumulative test:", error);
                        toast({ variant: "destructive", title: "Test Generation Failed" });
                    }
                }
            }
        }
        setSelectedLesson(null);
        setLessonDetails(null);
        setTranslatedExplanation(null);
    };

    const handleTranslateExplanation = async () => {
        if (!lessonDetails?.explanation_en) return;
        setIsTranslating(true);
        try {
            const result = await translateText({ text: lessonDetails.explanation_en, targetLanguage: "Arabic" });
            setTranslatedExplanation(result.translatedText);
        } catch (error) {
            toast({ variant: "destructive", title: "Translation Failed" });
        } finally {
            setIsTranslating(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-center">منهج اللغة الإنجليزية المتقدم</h1>
                <p className="text-muted-foreground text-center">
                    انقر على الدرس لبدء جلسة تعليمية تفاعلية مدعومة بالذكاء الاصطناعي.
                </p>
            </div>

            <div className="space-y-8">
                {curriculumData.map(module => (
                    <div key={module.module} className="space-y-6">
                        <h2 className="text-2xl font-bold tracking-tight text-accent border-b pb-2">
                           الوحدة {module.module}: <span className="text-white">{module.title}</span>
                           <span className="block text-lg text-muted-foreground font-normal">{module.titleAr}</span>
                        </h2>
                        {module.units.map(unit => (
                            <div key={unit.unit} className="space-y-4 ml-4 md:ml-6">
                                 <h3 className="text-xl font-bold tracking-tight">
                                    القسم {unit.unit}: {unit.title}
                                    <span className="block text-base text-muted-foreground font-normal">{unit.titleAr}</span>
                                 </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {unit.lessons.map(lesson => (
                                    <Card 
                                        key={lesson.code} 
                                        className="bg-card/50 backdrop-blur-sm hover:bg-card/70 hover:border-accent transition-all cursor-pointer"
                                        onClick={() => handleLessonClick(lesson)}
                                    >
                                        <CardContent className="p-4 flex items-center justify-between">
                                            <div>
                                                <p className="font-semibold text-lg">{lesson.topic}</p>
                                                <p className="text-muted-foreground">{lesson.topicAr}</p>
                                            </div>
                                            {isClient && completedLessons.includes(lesson.code) && (
                                                <CheckCircle className="h-6 w-6 text-green-500" />
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <Dialog open={!!selectedLesson} onOpenChange={(open) => !open && handleDialogClose()}>
                <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
                    <DialogHeader>
                        <DialogTitle className="text-center text-2xl text-accent">
                            {selectedLesson?.topic}
                             <span className="block text-lg text-muted-foreground font-normal mt-1">{selectedLesson?.topicAr}</span>
                        </DialogTitle>
                    </DialogHeader>
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center">
                            <Loader2 className="h-12 w-12 text-accent animate-spin" />
                            <p className="mt-4 text-muted-foreground">يقوم الذكاء الاصطناعي بصياغة درسك...</p>
                        </div>
                    ) : lessonDetails ? (
                        <div className="flex-1 overflow-y-auto p-4 space-y-6">
                            <div className="p-4 bg-muted/30 rounded-lg space-y-3">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-semibold flex items-center gap-2">
                                        <BookOpen /> الشرح
                                    </h3>
                                    <Button variant="outline" size="sm" onClick={handleTranslateExplanation} disabled={isTranslating}>
                                        {isTranslating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Languages className="h-4 w-4" />}
                                    </Button>
                                </div>
                                <p className="whitespace-pre-wrap">{lessonDetails.explanation_en}</p>
                                {translatedExplanation && (
                                    <div className="p-2 bg-accent/10 border-l-4 border-accent rounded-r-md">
                                        <p className="whitespace-pre-wrap font-semibold">{translatedExplanation}</p>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xl font-semibold flex items-center gap-2">
                                    <Sparkles /> أمثلة وسيناريوهات
                                </h3>
                                {lessonDetails.examples.map((ex, index) => (
                                    <div key={index} className="p-4 bg-muted/30 rounded-lg">
                                        <p className="font-bold text-lg mb-2">Scenario {index + 1}: {ex.scenario}</p>
                                        <div className="relative w-full aspect-video rounded-md overflow-hidden mb-3">
                                             <Image src={ex.imageUrl} alt={ex.scenario} layout="fill" objectFit="cover" className="bg-muted" />
                                        </div>
                                        <p className="text-base mb-2 p-2 bg-black/20 rounded-md">
                                            <strong className="text-accent">Example:</strong> "{ex.example_en}"
                                        </p>
                                        <p className="text-base text-right p-2 bg-black/20 rounded-md">
                                            <strong className="text-accent">:شرح المثال</strong> {ex.explanation_ar}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                         <div className="flex-1 flex flex-col items-center justify-center">
                            <p className="text-muted-foreground">Could not load lesson content.</p>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
