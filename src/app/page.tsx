
"use client";

import * as React from "react";
import {
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Loader,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTermData, TermDataInput } from "@/ai/flows/term-flow";
import {
  getDefinitionData,
  DefinitionDataInput,
} from "@/ai/flows/definition-flow";
import { useToast } from "@/hooks/use-toast";

const initialTerms = [
  "Artificial Intelligence",
  "Machine Learning",
  "Neural Network",
  "Deep Learning",
  "Natural Language Processing",
];

const definitions: Record<string, string> = {
  "Artificial Intelligence":
    "The theory and development of computer systems able to perform tasks normally requiring human intelligence.",
  "Machine Learning":
    "A field of AI that enables systems to learn and improve from experience without being explicitly programmed.",
  "Neural Network":
    "A series of algorithms that endeavors to recognize underlying relationships in a set of data through a process that mimics the way the human brain operates.",
  "Deep Learning":
    "A subfield of machine learning based on artificial neural networks with representation learning.",
  "Natural Language Processing":
    "A field of AI that enables computers to understand, interpret, and manipulate human language.",
};

type CardData = {
  id: string;
  englishTerm: string;
  englishDefinition: string;
  arabicTerm?: string;
  arabicDefinition?: string;
  termAudioUri?: string;
  definitionAudioUri?: string;
};

export default function LearnPage() {
  const [cards, setCards] = React.useState<CardData[]>(
    initialTerms.map((term, index) => ({
      id: `card-${index}`,
      englishTerm: term,
      englishDefinition: definitions[term],
    }))
  );
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const currentCard = cards[currentIndex];

  const speak = (text: string, lang: string) => {
    if (typeof window.speechSynthesis === "undefined") {
      toast({
        variant: "destructive",
        title: "خطأ",
        description: "متصفحك لا يدعم خاصية تحويل النص إلى كلام.",
      });
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    window.speechSynthesis.cancel(); // Cancel any previous speech
    window.speechSynthesis.speak(utterance);
  };
  
  const handlePlayAudio = (src: string, lang: string) => {
    if (src) {
        if(audioRef.current){
            audioRef.current.src = src;
            audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        }
    } else {
        const textToSpeak = lang === 'ar-SA' ? currentCard.arabicDefinition : currentCard.englishTerm;
        if(textToSpeak) speak(textToSpeak, lang);
    }
  };

  const fetchCardDetails = React.useCallback(
    async (index: number) => {
      const card = cards[index];
      // Fetch only if data is missing
      if (!card.arabicTerm || !card.arabicDefinition) {
        setIsLoading(true);
        try {
          const termInput: TermDataInput = { englishTerm: card.englishTerm };
          const definitionInput: DefinitionDataInput = {
            englishDefinition: card.englishDefinition,
          };

          // Use Promise.all to fetch in parallel
          const [termResult, definitionResult] = await Promise.all([
            getTermData(termInput),
            getDefinitionData(definitionInput),
          ]);

          const updatedCards = [...cards];
          updatedCards[index] = {
            ...card,
            arabicTerm: termResult.termTranslation,
            arabicDefinition: definitionResult.definitionTranslation,
          };
          setCards(updatedCards);
        } catch (error) {
          console.error("Failed to fetch card details:", error);
          toast({
            variant: "destructive",
            title: "خطأ في الشبكة",
            description: "فشل في جلب بيانات البطاقة. يرجى المحاولة مرة أخرى.",
          });
        } finally {
          setIsLoading(false);
        }
      }
    },
    [cards, toast]
  );

  React.useEffect(() => {
    fetchCardDetails(currentIndex);
  }, [currentIndex, fetchCardDetails]);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleFlip = () => {
    if (!isLoading) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">تعلم</h1>
        <p className="text-muted-foreground">
          استخدم البطاقات التعليمية لإتقان المفاهيم الأساسية.
        </p>
      </div>

      <div
        className="w-full max-w-md h-72 perspective-1000"
        onClick={handleFlip}
      >
        <div
          className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front of the Card */}
          <div className="absolute w-full h-full backface-hidden">
            <Card className="flex flex-col items-center justify-center w-full h-full text-center bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-4xl font-bold">
                  {currentCard.englishTerm}
                </CardTitle>
                <CardDescription>المصطلح الإنجليزي</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    speak(currentCard.englishTerm, "en-US");
                  }}
                  aria-label="Speak English term"
                >
                  <Volume2 className="w-6 h-6" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Back of the Card */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180">
            <Card className="flex flex-col items-center justify-center w-full h-full p-6 text-center bg-card/80 backdrop-blur-sm">
              {isLoading ? (
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Loader className="w-8 h-8 animate-spin" />
                  <span className="text-lg">جارٍ التحميل...</span>
                </div>
              ) : (
                <>
                  <CardHeader>
                    <CardTitle className="text-3xl font-bold text-accent">
                      {currentCard.arabicTerm}
                    </CardTitle>
                    <CardDescription>المصطلح العربي</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-lg">{currentCard.arabicDefinition}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        speak(
                          `${currentCard.arabicTerm}. ${currentCard.arabicDefinition}`,
                          "ar-SA"
                        );
                      }}
                      aria-label="Speak Arabic term and definition"
                    >
                      <Volume2 className="w-6 h-6" />
                    </Button>
                  </CardContent>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>

      <div className="flex items-center w-full max-w-md space-x-4">
        <Button
          onClick={handlePrev}
          variant="outline"
          className="w-full"
          aria-label="Previous card"
        >
          <ChevronLeft className="w-5 h-5" />
          السابق
        </Button>
        <div className="flex-grow text-center text-muted-foreground">
          {currentIndex + 1} / {cards.length}
        </div>
        <Button
          onClick={handleNext}
          variant="outline"
          className="w-full"
          aria-label="Next card"
        >
          التالي
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
