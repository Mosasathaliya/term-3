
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import { generateStory, StoryOutput } from "@/ai/flows/story-flow";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// Simplified curriculum data for topic selection
const grammarTopics = [
    {
        module: "Advanced Grammar",
        lessons: [
            { topic: "Subjunctive Mood", objective: "Use subjunctive in formal demands" },
            { topic: "Inversion", objective: "Emphasize with negative adverbs" },
            { topic: "Ellipsis", objective: "Omit redundant words" },
        ]
    },
    {
        module: "Nuanced Tenses",
        lessons: [
            { topic: "Future Perfect Continuous", objective: "Project ongoing future actions" },
            { topic: "Past Modals", objective: "Speculate about past events" },
            { topic: "Narrative Tenses", objective: "Create stylistic tense shifts" },
        ]
    }
];

type VocabularyMap = { [key: string]: string };

const InteractiveStory = ({ story, vocabulary }: { story: string, vocabulary: VocabularyMap }) => {
    const words = story.split(/(\s+)/); // Split by spaces, keeping them

    return (
        <TooltipProvider>
            <p className="leading-relaxed text-lg text-foreground/90">
                {words.map((word, index) => {
                    const cleanWord = word.replace(/[.,!?;:"“]/g, '');
                    const translation = vocabulary[cleanWord.toLowerCase()];

                    if (translation) {
                        return (
                            <Tooltip key={index} delayDuration={100}>
                                <TooltipTrigger asChild>
                                    <span className="text-accent font-bold cursor-pointer hover:underline">{word}</span>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{translation}</p>
                                </TooltipContent>
                            </Tooltip>
                        );
                    }
                    return <span key={index}>{word}</span>;
                })}
            </p>
        </TooltipProvider>
    );
};


export function StoryMotivationGame() {
    const [selectedTopic, setSelectedTopic] = React.useState<string>("");
    const [isLoading, setIsLoading] = React.useState(false);
    const [storyData, setStoryData] = React.useState<StoryOutput | null>(null);
    const { toast } = useToast();

    const handleGenerateStory = async () => {
        if (!selectedTopic) {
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
            const [topic, objective] = selectedTopic.split('|');
            const result = await generateStory({ topic, objective });
            setStoryData(result);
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

    const vocabularyMap = React.useMemo(() => {
        if (!storyData) return {};
        return storyData.vocabulary.reduce((acc, current) => {
            acc[current.word.toLowerCase()] = current.translation;
            return acc;
        }, {} as VocabularyMap);
    }, [storyData]);


    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
                <Select onValueChange={setSelectedTopic} value={selectedTopic}>
                    <SelectTrigger className="w-full sm:w-[300px]">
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

                <Button onClick={handleGenerateStory} disabled={isLoading} className="w-full sm:w-auto">
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    إنشاء القصة
                </Button>
            </div>

            {isLoading && (
                 <div className="text-center p-8">
                     <Loader2 className="mx-auto h-12 w-12 animate-spin text-accent" />
                     <p className="mt-4 text-muted-foreground">AI is crafting your story...</p>
                 </div>
            )}
            
            {storyData && (
                <Card className="bg-background/30">
                    <CardHeader>
                        <CardTitle className="text-2xl text-accent">{storyData.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                             <h3 className="text-xl font-semibold mb-2">The Story</h3>
                             <InteractiveStory story={storyData.story} vocabulary={vocabularyMap} />
                        </div>

                         <div className="p-4 bg-muted/50 rounded-lg">
                             <h3 className="text-xl font-semibold mb-2">Grammar Explanation</h3>
                             <p className="leading-relaxed text-muted-foreground">{storyData.explanation}</p>
                         </div>
                         
                         <div>
                             <h3 className="text-xl font-semibold mb-2">Key Vocabulary</h3>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {storyData.vocabulary.map((v, i) => (
                                    <div key={i} className="p-3 bg-muted/50 rounded-lg">
                                        <p className="font-bold text-foreground">{v.word}</p>
                                        <p className="text-sm text-accent">{v.translation}</p>
                                    </div>
                                ))}
                             </div>
                         </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
