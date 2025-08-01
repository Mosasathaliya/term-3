
"use client";

import React, { useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Volume2 } from "lucide-react";

const wordList = [
  {
    word: "Ephemeral",
    explanation: "Lasting for a very short time."
  },
  {
    word: "Ubiquitous",
    explanation: "Present, appearing, or found everywhere."
  },
  {
    word: "Mellifluous",
    explanation: "A sound that is sweet and musical; pleasant to hear."
  },
  {
    word: "Pulchritudinous",
    explanation: "Having great physical beauty."
  },
  {
    word: "Serendipity",
    explanation: "The occurrence and development of events by chance in a happy or beneficial way."
  }
];

export function CardGame() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % wordList.length);
  };

  const handleSpeak = useCallback((text: string) => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const currentCard = wordList[currentIndex];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>ابدأ اللعبة</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-card border-border" dir="ltr">
        <DialogHeader>
          <DialogTitle>Card Game</DialogTitle>
          <DialogDescription>
            Click the speaker to hear the word. Click next to continue.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Card className="min-h-[200px] flex flex-col justify-center items-center text-center p-6">
            <CardContent className="flex flex-col items-center justify-center gap-4">
               <div className="flex items-center gap-2">
                <h2 className="text-3xl font-bold text-primary-foreground">{currentCard.word}</h2>
                <Button variant="ghost" size="icon" onClick={() => handleSpeak(currentCard.word)}>
                  <Volume2 className="h-6 w-6 text-accent" />
                  <span className="sr-only">Speak word</span>
                </Button>
              </div>
              <p className="text-muted-foreground">{currentCard.explanation}</p>
            </CardContent>
          </Card>
        </div>
        <DialogFooter className="sm:justify-between gap-2">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogClose>
          <Button onClick={handleNextCard}>
            التالي
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
