
"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, BookOpen, ChevronRight } from "lucide-react";
import { generateStory } from "@/ai/flows/story-flow";
import type { StoryData as StoryDataType } from "@/ai/flows/story-flow";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { InteractiveText } from "./interactive-text";
import { AITutorChat } from "./ai-tutor-chat";
import { generateLessonTest } from "@/ai/flows/lesson-test-flow";
import type { TestOutput } from "@/ai/flows/test-flow";

// Exporting StoryData type for use in other components
export type StoryData = StoryDataType;


// Expanded curriculum data for topic selection
const grammarTopics = [
    {
        module: "Advanced Grammar",
        lessons: [
            { topic: "Subjunctive Mood", topicAr: "صيغة الشرط", objective: "Use subjunctive in formal demands" },
            { topic: "Inversion", topicAr: "القلب", objective: "Emphasize with negative adverbs" },
            { topic: "Ellipsis", topicAr: "الحذف", objective: "Omit redundant words" },
            { topic: "Cleft Sentences", topicAr: "الجمل المشقوقة", objective: "Focus on specific information" },
            { topic: "Participle Clauses", topicAr: "عبارات اسم المفعول/الفاعل", objective: "Condense and link ideas" }
        ]
    },
    {
        module: "Nuanced Tenses & Modals",
        lessons: [
            { topic: "Future Perfect Continuous", topicAr: "المستقبل التام المستمر", objective: "Project ongoing future actions" },
            { topic: "Past Modals", topicAr: "أفعال المودال في الماضي", objective: "Speculate about past events" },
            { topic: "Narrative Tenses", topicAr: "أزمنة السرد", objective: "Create stylistic tense shifts" },
            { topic: "Modal Perfects", topicAr: "المودال التام", objective: "Express past possibilities or regrets" },
            { topic: "Hypothetical Conditionals", topicAr: "الجمل الشرطية الافتراضية", objective: "Discuss unreal past and present situations" }
        ]
    },
    {
        module: "Advanced Punctuation",
        lessons: [
            { topic: "Semicolons vs. Colons", topicAr: "الفاصلة المنقوطة مقابل النقطتين", objective: "Link related independent clauses" },
            { topic: "Em-Dashes for Emphasis", topicAr: "الشرطة المطولة للتأكيد", objective: "Set off information for dramatic effect" },
            { topic: "Parentheses for Asides", topicAr: "الأقواس للمعلومات الجانبية", objective: "Insert non-essential information" },
            { topic: "Avoiding Comma Splices", topicAr: "تجنب لصق الجمل بالفاصلة", objective: "Correctly join independent clauses" },
            { topic: "Quotations within Quotations", topicAr: "الاقتباسات داخل الاقتباسات", objective: "Properly nest quoted material" }
        ]
    },
    {
        module: "Determiners & Pronouns",
        lessons: [
            { topic: "Advanced Determiners", topicAr: "المحددات المتقدمة", objective: "Use 'whatever', 'whichever' with precision" },
            { topic: "Reflexive vs. Emphatic Pronouns", topicAr: "الضمائر الانعكاسية مقابل الضمائر التوكيدية", objective: "Distinguish between their functions" },
            { topic: "Reciprocal Pronouns", topicAr: "الضمائر المتبادلة", objective: "Use 'each other' and 'one another' correctly" },
            { topic: "Generic 'you', 'one', and 'they'", topicAr: "الضمائر العامة 'you', 'one', 'they'", objective: "Refer to people in general" },
            { topic: "Possessive vs. Genitive Case", topicAr: "حالة الملكية مقابل حالة الإضافة", objective: "Understand the nuances of possession" }
        ]
    },
    {
        module: "Stylistic Devices",
        lessons: [
            { topic: "Parallelism", topicAr: "التوازي", objective: "Create balanced and rhythmic sentences" },
            { topic: "Chiasmus", topicAr: "التصالب", objective: "Use inverted structures for rhetorical effect" },
            { topic: "Anaphora and Epiphora", topicAr: "الجناس الاستهلالي والتكرار النهائي", objective: "Use repetition for emphasis" },
            { topic: "Zeugma", topicAr: "الحمل على معنيين", objective: "Use a single word to govern two parts of a sentence" },
            { topic: "Antithesis", topicAr: "الطباق", objective: "Juxtapose contrasting ideas" }
        ]
    },
    {
        module: "Phrasal Verbs & Idioms",
        lessons: [
            { topic: "Separable vs. Inseparable Phrasal Verbs", topicAr: "الأفعال المركبة القابلة للفصل وغير القابلة للفصل", objective: "Master pronoun placement" },
            { topic: "Three-Part Phrasal Verbs", topicAr: "الأفعال المركبة الثلاثية", objective: "Use verbs like 'look forward to'" },
            { topic: "Formal vs. Informal Phrasal Verbs", topicAr: "الأفعال المركبة الرسمية وغير الرسمية", objective: "Choose appropriate verbs for context" },
            { topic: "Idiomatic Expressions with 'Mind'", topicAr: "التعبيرات الاصطلاحية مع 'Mind'", objective: "Understand phrases like 'bear in mind'" },
            { topic: "Business Idioms", topicAr: "مصطلحات الأعمال الاصطلاحية", objective: "Use phrases like 'get the ball rolling'" }
        ]
    },
     {
        module: "Reported Speech",
        lessons: [
            { topic: "Reporting Verbs", topicAr: "أفعال النقل", objective: "Use verbs beyond 'say' and 'tell'" },
            { topic: "Reporting Questions and Commands", topicAr: "نقل الأسئلة والأوامر", objective: "Apply correct word order and structure" },
            { topic: "Tense Shift in Reported Speech", topicAr: "تغير الزمن في الكلام المنقول", objective: "Understand backshifting rules" },
            { topic: "Reporting with Modals", topicAr: "النقل مع أفعال المودال", objective: "Report sentences containing modal verbs" },
            { topic: "Summarizing and Reporting", topicAr: "التلخيص والنقل", objective: "Condense and report main ideas" }
        ]
    }
];


type StoryMotivationGameProps = {
    onTestGenerated: (newTest: TestOutput) => void;
    onStoryGenerated: (story: StoryData) => void;
};

export function StoryMotivationGame({ onTestGenerated, onStoryGenerated }: StoryMotivationGameProps) {
    const [selectedTopicData, setSelectedTopicData] = React.useState<{ topic: string, topicAr: string, objective: string } | null>(null);
    const [isLoading, setIsLoading] = React.useState(false);
    const [storyData, setStoryData] = React.useState<StoryData | null>(null);
    const [isLessonOpen, setIsLessonOpen] = React.useState(false);
    const [isTutorOpen, setIsTutorOpen] = React.useState(false);
    const { toast } = useToast();
    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    const handleGenerateStory = async () => {
        if (!selectedTopicData) {
            toast({
                variant: "destructive",
                title: "Please select a topic",
                description: "You must choose a grammar topic to generate a story.",
            });
            return;
        }

        setIsLoading(true);
        setStoryData(null);

        try {
            const result = await generateStory(selectedTopicData);
            setStoryData(result);
            onStoryGenerated(result); // Pass story to parent
            setIsLessonOpen(true);
        } catch (error) {
            console.error("Story generation failed:", error);
            toast({
                variant: "destructive",
                title: "Error Generating Story",
                description: "There was a problem creating the story. Please try again later.",
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleLessonClose = async () => {
        setIsLessonOpen(false);
        if (storyData) {
             toast({ title: "Generating Lesson Test...", description: "A quiz based on this lesson will be added to your Test Papers." });
             try {
                const testResult = await generateLessonTest({
                    topic: selectedTopicData?.topic || '',
                    story: storyData.story,
                });
                onTestGenerated(testResult);
                toast({ title: "Test Ready!", description: "A new test has been added to your Test Papers." });
             } catch (error) {
                 console.error("Lesson test generation failed:", error);
                 toast({ variant: "destructive", title: "Error", description: "Could not generate the lesson test." });
             }
        }
    };

    const handleTopicChange = (value: string) => {
        const [topic, objective] = value.split('|');
        const lesson = grammarTopics.flatMap(g => g.lessons).find(l => l.topic === topic && l.objective === objective);
        if(lesson) {
            setSelectedTopicData(lesson);
        }
    }


    return (
        <div className="space-y-4">
             <audio ref={audioRef} className="hidden" />
            <div className="flex flex-col sm:flex-row gap-4">
                <Select onValueChange={handleTopicChange}>
                    <SelectTrigger>
                        <SelectValue placeholder="اختر موضوعًا نحويًا..." />
                    </SelectTrigger>
                    <SelectContent>
                        {grammarTopics.map(group => (
                            <SelectGroup key={group.module}>
                                <SelectLabel>{group.module}</SelectLabel>
                                {group.lessons.map(lesson => (
                                    <SelectItem key={lesson.topic} value={`${lesson.topic}|${lesson.objective}`}>
                                        {lesson.topic}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        ))}
                    </SelectContent>
                </Select>

                <Button onClick={handleGenerateStory} disabled={isLoading || !selectedTopicData} className="w-full sm:w-auto">
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    إنشاء القصة
                </Button>
            </div>
            
            <Dialog open={isLessonOpen} onOpenChange={(open) => { if(!open) handleLessonClose(); }}>
                <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
                    {storyData && selectedTopicData ? (
                        <>
                        <DialogHeader>
                            <DialogTitle className="text-2xl text-accent text-center">
                                {selectedTopicData.topic}
                                <span className="block text-lg text-muted-foreground font-normal mt-1">{selectedTopicData.topicAr}</span>
                            </DialogTitle>
                        </DialogHeader>
                        <div className="flex-1 overflow-y-auto p-4 space-y-6">
                            <div className="p-4 bg-muted/30 rounded-lg">
                                <h3 className="text-xl font-semibold mb-2 flex items-center gap-2"><BookOpen /> The Story: {storyData.title}</h3>
                                <InteractiveText text={storyData.story} vocabulary={storyData.vocabulary} audioRef={audioRef} />
                            </div>

                             <div className="p-4 bg-muted/30 rounded-lg">
                                 <h3 className="text-xl font-semibold mb-2">Grammar Explanation</h3>
                                 <InteractiveText text={storyData.explanation} vocabulary={storyData.vocabulary} audioRef={audioRef} />
                             </div>
                        </div>
                        <div className="flex justify-between items-center p-4 border-t">
                            <Button variant="secondary" onClick={() => handleLessonClose()}>
                                Finish Lesson & Create Test
                            </Button>
                             <Button onClick={() => setIsTutorOpen(true)}>
                                Explain Further <ChevronRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                        </>
                    ) : (
                        <div className="text-center p-8">
                             <Loader2 className="mx-auto h-12 w-12 animate-spin text-accent" />
                             <p className="mt-4 text-muted-foreground">AI is crafting your lesson...</p>
                         </div>
                    )}
                </DialogContent>
            </Dialog>

            <Dialog open={isTutorOpen} onOpenChange={setIsTutorOpen}>
                <DialogContent className="max-w-2xl h-[70vh] flex flex-col p-0 gap-0">
                     {storyData && selectedTopicData && (
                         <>
                            <DialogHeader className="p-4 border-b">
                                <DialogTitle>AI Grammar Tutor</DialogTitle>
                                <DialogDescription>
                                    Ask anything about: {selectedTopicData.topic}
                                </DialogDescription>
                            </DialogHeader>
                            <AITutorChat
                                topic={selectedTopicData.topic}
                                explanation={storyData.explanation}
                            />
                        </>
                     )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
