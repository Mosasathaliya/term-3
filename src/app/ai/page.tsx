
"use client";

import * as React from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Word } from '@/components/card-game';
import { StoryData } from '@/components/story-motivation-game';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookOpen, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function AiPage() {
  const [viewedWords] = useLocalStorage<Word[]>('viewedWords', []);
  const [generatedStories] = useLocalStorage<StoryData[]>('generatedStories', []);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const renderLoadingSkeleton = () => (
    <div className="space-y-4 p-6">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-6 w-5/6" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">مكتبة الذكاء الاصطناعي</h1>
        <p className="text-muted-foreground">
          راجع كل المحتوى الذي أنشأته بواسطة الذكاء الاصطناعي.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Stories Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Card className="bg-card/50 backdrop-blur-sm hover:bg-card/70 cursor-pointer transition-colors group">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <BookOpen className="h-8 w-8 text-accent group-hover:scale-110 transition-transform" />
                  <div>
                    <CardTitle>القصص والدروس المحفوظة</CardTitle>
                    <CardDescription>
                      تم حفظ جميع القصص التي أنشأتها وتفسيرات القواعد هنا.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
            <DialogHeader>
              <DialogTitle>القصص والدروس المحفوظة</DialogTitle>
              <DialogDescription>
                تصفح القصص وتفسيرات القواعد التي أنشأتها.
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 overflow-hidden">
                <ScrollArea className="h-full pr-4">
                 {!isClient ? renderLoadingSkeleton() : (
                    generatedStories.length > 0 ? (
                    <Accordion type="single" collapsible className="w-full">
                        {generatedStories.map((story, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-lg text-accent">
                            {story.title}
                            </AccordionTrigger>
                            <AccordionContent className="space-y-4 p-2">
                            <div>
                                <h4 className="font-semibold mb-2">القصة</h4>
                                <p className="whitespace-pre-wrap">{story.story}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">شرح القواعد</h4>
                                <p className="whitespace-pre-wrap">{story.explanation}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">المفردات</h4>
                                <ul className="list-disc pl-5 space-y-1">
                                {story.vocabulary.map(v => <li key={v.word}><strong>{v.word}:</strong> {v.translation}</li>)}
                                </ul>
                            </div>
                            </AccordionContent>
                        </AccordionItem>
                        ))}
                    </Accordion>
                    ) : (
                    <p className="text-muted-foreground text-center py-10">لم يتم إنشاء أي قصص بعد.</p>
                    )
                )}
                </ScrollArea>
            </div>
          </DialogContent>
        </Dialog>

        {/* Vocabulary Dialog */}
        <Dialog>
            <DialogTrigger asChild>
                <Card className="bg-card/50 backdrop-blur-sm hover:bg-card/70 cursor-pointer transition-colors group">
                <CardHeader>
                    <div className="flex items-center gap-4">
                    <Sparkles className="h-8 w-8 text-accent group-hover:scale-110 transition-transform" />
                    <div>
                        <CardTitle>سجل مفردات البطاقات التعليمية</CardTitle>
                        <CardDescription>
                         تم حفظ جميع الكلمات التي شاهدتها في لعبة البطاقات التعليمية هنا.
                        </CardDescription>
                    </div>
                    </div>
                </CardHeader>
                </Card>
            </DialogTrigger>
            <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
                 <DialogHeader>
                    <DialogTitle>سجل المفردات</DialogTitle>
                    <DialogDescription>
                        فيما يلي جميع الكلمات التي شاهدتها في لعبة البطاقات التعليمية.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex-1 overflow-hidden">
                    <ScrollArea className="h-full pr-4">
                     {!isClient ? renderLoadingSkeleton() : (
                        viewedWords.length > 0 ? (
                        <ul className="space-y-2">
                            {viewedWords.map((word, index) => (
                            <li key={index} className="p-3 bg-muted/50 rounded-md">
                                <strong className="text-accent">{word.term}:</strong> {word.definition}
                            </li>
                            ))}
                        </ul>
                        ) : (
                        <p className="text-muted-foreground text-center py-10">لم تتم مشاهدة أي كلمات بعد.</p>
                        )
                    )}
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
