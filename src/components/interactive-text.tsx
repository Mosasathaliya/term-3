
"use client";

import * as React from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getWordAudio } from '@/ai/flows/word-audio-flow';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type VocabularyMap = { [key: string]: string };

type InteractiveTextProps = {
  text: string;
  vocabulary: { word: string; translation: string; }[];
  audioRef: React.RefObject<HTMLAudioElement>;
};

export const InteractiveText = ({ text, vocabulary, audioRef }: InteractiveTextProps) => {
  const [loadingWord, setLoadingWord] = React.useState<string | null>(null);
  const { toast } = useToast();

  const vocabularyMap = React.useMemo(() => {
    return vocabulary.reduce((acc, current) => {
      acc[current.word.toLowerCase()] = current.translation;
      return acc;
    }, {} as VocabularyMap);
  }, [vocabulary]);

  const words = text.split(/(\s+|[.,!?;:"“”\n\r])/);

  const handleWordClick = async (e: React.MouseEvent<HTMLSpanElement>, word: string) => {
    e.stopPropagation(); // Prevents popover from closing immediately
    if (loadingWord === word) return;
    setLoadingWord(word);
    try {
      const { audioUri } = await getWordAudio({ word });
      if (audioRef.current && audioUri) {
        audioRef.current.src = audioUri;
        audioRef.current.play();
      }
    } catch (error) {
      console.error("Error fetching word audio", error);
      toast({ variant: 'destructive', title: 'Audio Error', description: 'Could not fetch audio for this word.' });
    } finally {
      setLoadingWord(null);
    }
  };

  return (
      <p className="leading-relaxed text-lg text-foreground/90 whitespace-pre-wrap">
        {words.map((word, index) => {
          const cleanWord = word.replace(/[.,!?;:"“”]/g, '').toLowerCase();
          const translation = vocabularyMap[cleanWord];
          const originalWord = word.replace(/[.,!?;:"“”]/g, '');

          if (translation) {
            return (
              <Popover key={index}>
                <PopoverTrigger asChild>
                  <span
                    className="text-accent font-bold cursor-pointer hover:underline"
                    onClick={(e) => handleWordClick(e, originalWord)}
                  >
                    {loadingWord === originalWord ? <Loader2 className="h-4 w-4 animate-spin inline-block mx-1" /> : word}
                  </span>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-2">
                  <p>{translation}</p>
                </PopoverContent>
              </Popover>
            );
          }
          return <span key={index}>{word}</span>;
        })}
      </p>
  );
};
