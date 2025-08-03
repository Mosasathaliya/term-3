
"use client";

import * as React from "react";
import { TestOutput } from "@/ai/flows/test-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type TestPaperProps = {
  testData: TestOutput;
  onTestSubmit?: () => void;
};

type Submission = {
  [questionIndex: number]: string; // selected answer
};

export function TestPaper({ testData, onTestSubmit }: TestPaperProps) {
  const [submission, setSubmission] = React.useState<Submission>({});
  const [results, setResults] = React.useState<boolean[] | null>(null);
  const [score, setScore] = React.useState<number | null>(null);
  const { toast } = useToast();

  const handleSelectionChange = (questionIndex: number, selectedOption: string) => {
    setSubmission({
      ...submission,
      [questionIndex]: selectedOption,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(submission).length !== testData.questions.length) {
       toast({
        variant: "destructive",
        title: "خطأ",
        description: "الرجاء الإجابة على جميع الأسئلة قبل الإرسال.",
      });
      return;
    }

    const newResults = testData.questions.map((q, index) => {
      return submission[index] === q.correctAnswer;
    });
    setResults(newResults);

    const newScore = newResults.filter(Boolean).length;
    setScore(newScore);

     toast({
        title: "تم تقديم الاختبار!",
        description: `لقد سجلت ${newScore} من ${testData.questions.length}.`,
      });
      
    if (onTestSubmit) {
        // Delay closing to let user see score
        setTimeout(onTestSubmit, 2000);
    }
  };
  
  const getOptionLabelClass = (questionIndex: number, option: string) => {
      if (!results) return "";
      const question = testData.questions[questionIndex];
      const isCorrect = option === question.correctAnswer;
      const isSelected = submission[questionIndex] === option;

      if (isCorrect) return "text-green-500 font-bold";
      if (isSelected && !isCorrect) return "text-red-500 line-through";
      return "";
  };


  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        {testData.questions.map((q, index) => (
          <Card key={index} className="bg-background/30 p-4">
            <CardContent className="p-0">
              <p className="font-semibold mb-4">
                {index + 1}. {q.question}
              </p>
              <RadioGroup
                value={submission[index]}
                onValueChange={(value) => handleSelectionChange(index, value)}
                disabled={!!results}
              >
                {q.options.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-center space-x-2 rtl:space-x-reverse">
                    <RadioGroupItem value={option} id={`q${index}-o${optionIndex}`} />
                    <Label htmlFor={`q${index}-o${optionIndex}`} className={cn("cursor-pointer", getOptionLabelClass(index, option))}>
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        ))}
         <CardFooter className="flex justify-between items-center p-0 pt-4">
            {results === null ? (
                 <Button type="submit">إرسال الإجابات</Button>
            ) : (
                <div className="text-2xl font-bold text-accent">
                    النتيجة: {score} / {testData.questions.length}
                </div>
            )}
        </CardFooter>
      </div>
    </form>
  );
}
