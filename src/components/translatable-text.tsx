
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Languages } from "lucide-react";
import { translateText } from "@/ai/flows/translate-flow";
import { useToast } from "@/hooks/use-toast";

type TranslatableTextProps = {
  text: string;
};

export function TranslatableText({ text }: TranslatableTextProps) {
  const [translation, setTranslation] = React.useState<string | null>(null);
  const [isTranslating, setIsTranslating] = React.useState(false);
  const { toast } = useToast();

  const handleTranslate = async () => {
    if (translation) {
        // If translation is already visible, hide it.
        setTranslation(null);
        return;
    }

    setIsTranslating(true);
    try {
      const result = await translateText({ text, targetLanguage: "Arabic" });
      setTranslation(result.translatedText);
    } catch (error) {
      console.error("Translation error:", error);
      toast({
        variant: "destructive",
        title: "Translation Failed",
        description: "Could not retrieve the translation. Please try again.",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <p className="flex-1 whitespace-pre-wrap">{text}</p>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleTranslate}
          disabled={isTranslating}
          className="h-7 w-7 flex-shrink-0"
        >
          {isTranslating ? <Loader2 className="animate-spin" /> : <Languages />}
           <span className="sr-only">Translate</span>
        </Button>
      </div>
      {translation && (
        <div className="mt-2 p-2 bg-accent/10 text-accent-foreground border-l-4 border-accent rounded-r-md">
          <p className="whitespace-pre-wrap font-semibold">{translation}</p>
        </div>
      )}
    </div>
  );
}
