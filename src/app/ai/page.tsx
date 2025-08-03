
"use client";

import * as React from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Word } from '@/components/card-game';
import { StoryData } from '@/components/story-motivation-game';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AiPage() {
  const [viewedWords] = useLocalStorage<Word[]>('viewedWords', []);
  const [generatedStories] = useLocalStorage<StoryData[]>('generatedStories', []);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const renderLoadingSkeleton = () => (
    <div className="space-y-4">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-20 w-full" />
    </div>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-center">مكتبة الذكاء الاصطناعي</h1>
      <p className="text-muted-foreground text-center">
        راجع كل المحتوى الذي أنشأته بواسطة الذكاء الاصطناعي.
      </p>

      <Tabs defaultValue="stories" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="stories">
            <BookOpen className="mr-2 h-4 w-4" />
            القصص التي تم إنشاؤها
          </TabsTrigger>
          <TabsTrigger value="vocabulary">
            <Sparkles className="mr-2 h-4 w-4" />
            سجل المفردات
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stories">
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>القصص والدروس المحفوظة</CardTitle>
              <CardDescription>
                تم حفظ جميع القصص التي أنشأتها وتفسيرات القواعد هنا.
              </CardDescription>
            </CardHeader>
            <CardContent>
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
                  <p className="text-muted-foreground">لم يتم إنشاء أي قصص بعد.</p>
                )
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="vocabulary">
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>سجل مفردات البطاقات التعليمية</CardTitle>
              <CardDescription>
                تم حفظ جميع الكلمات التي شاهدتها في لعبة البطاقات التعليمية هنا.
              </CardDescription>
            </CardHeader>
            <CardContent>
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
                  <p className="text-muted-foreground">لم تتم مشاهدة أي كلمات بعد.</p>
                )
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
