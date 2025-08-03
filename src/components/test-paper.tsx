
"use client";

import * as React from "react";
import { TestOutput } from "@/ai/flows/test-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Trophy, Loader2 } from "lucide-react";
import { getMistakeExplanation } from "@/ai/flows/mistake-explanation-flow";

export type Mistake = {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  term: string;
  explanation: string;
};

type TestPaperProps = {
  testData: TestOutput;
  onTestSubmit?: () => void;
  onMistake: (mistake: Mistake) => void;
};

export function TestPaper({ testData, onTestSubmit, onMistake }: TestPaperProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState<string | null>(null);
  const [answerStatus, setAnswerStatus] = React.useState<"correct" | "incorrect" | "loading" | null>(null);
  const [score, setScore] = React.useState(0);
  const [isFinished, setIsFinished] = React.useState(false);

  const currentQuestion = testData.questions[currentQuestionIndex];

  const handleNextStep = React.useCallback(() => {
    if (currentQuestionIndex < testData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setAnswerStatus(null);
    } else {
      setIsFinished(true);
    }
  }, [currentQuestionIndex, testData.questions.length]);

  const handleAnswerSelect = async (option: string) => {
    if (answerStatus) return;

    setSelectedAnswer(option);
    const isCorrect = option === currentQuestion.correctAnswer;

    if (isCorrect) {
      setScore(prev => prev + 1);
      setAnswerStatus("correct");
      setTimeout(handleNextStep, 1500);
    } else {
      setAnswerStatus("loading");
      try {
        const explanationResult = await getMistakeExplanation({
          question: currentQuestion.question,
          wrongAnswer: option,
          correctAnswer: currentQuestion.correctAnswer
        });

        onMistake({
          question: currentQuestion.question,
          userAnswer: option,
          correctAnswer: currentQuestion.correctAnswer,
          term: currentQuestion.term,
          explanation: explanationResult.explanation,
        });

        setAnswerStatus("incorrect");
        setTimeout(handleNextStep, 2000); // Give more time to see the red X and the new explanation logic
      } catch (error) {
        console.error("Failed to get mistake explanation:", error);
        // If explanation fails, still log the mistake with a default message
        onMistake({
          question: currentQuestion.question,
          userAnswer: option,
          correctAnswer: currentQuestion.correctAnswer,
          term: currentQuestion.term,
          explanation: "Could not load AI explanation for this mistake.",
        });
        setAnswerStatus("incorrect");
        setTimeout(handleNextStep, 1500);
      }
    }
  };

  if (isFinished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-6"
      >
        <Trophy className="h-16 w-16 mx-auto text-yellow-400" />
        <h2 className="text-2xl font-bold mt-4">اكتمل الاختبار!</h2>
        <p className="text-muted-foreground text-lg mt-2">
          نتيجتك النهائية هي
        </p>
        <p className="text-4xl font-bold text-accent my-4">
          {score} / {testData.questions.length}
        </p>
        <Button onClick={onTestSubmit}>
          إغلاق
        </Button>
      </motion.div>
    );
  }
  
  const getOptionLabelClass = (option: string) => {
      if (!answerStatus || selectedAnswer !== option) return "";
      if (answerStatus === 'correct') return "text-green-500";
      if (answerStatus === 'incorrect') return "text-red-500";
      return "";
  }
  
  const getOptionIndicator = (option: string) => {
    if (!answerStatus || selectedAnswer !== option) return null;
    if (answerStatus === 'correct') {
      return <CheckCircle2 className="h-5 w-5 text-green-500" />;
    }
    if (answerStatus === 'incorrect') {
      return <XCircle className="h-5 w-5 text-red-500" />;
    }
    if (answerStatus === 'loading') {
      return <Loader2 className="h-5 w-5 animate-spin" />
    }
    return null;
  }

  return (
    <div className="p-2" style={{minHeight: '350px'}}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="bg-transparent border-0 shadow-none">
            <CardHeader>
              <CardTitle className="text-lg text-muted-foreground">
                السؤال {currentQuestionIndex + 1} من {testData.questions.length}
              </CardTitle>
              <p className="font-semibold text-xl pt-2" style={{minHeight: '60px'}}>
                {currentQuestion.question}
              </p>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={selectedAnswer ?? ""}
                onValueChange={handleAnswerSelect}
                disabled={!!answerStatus}
                className="space-y-3"
              >
                {currentQuestion.options.map((option, optionIndex) => (
                   <motion.div
                    key={optionIndex}
                    initial={answerStatus === 'incorrect' && selectedAnswer === option ? {x:0} : {}}
                    animate={answerStatus === 'incorrect' && selectedAnswer === option ? {x: [-5, 5, -5, 5, 0]} : {}}
                    transition={answerStatus === 'incorrect' && selectedAnswer === option ? {duration: 0.5} : {}}
                   >
                    <Label
                        htmlFor={`q${currentQuestionIndex}-o${optionIndex}`}
                        className={cn(
                        "flex items-center justify-between w-full p-4 rounded-lg border-2 cursor-pointer transition-colors",
                        "border-border hover:border-accent",
                        selectedAnswer === option && "border-accent",
                        answerStatus === 'correct' && selectedAnswer === option && "border-green-500 bg-green-500/10",
                        answerStatus === 'incorrect' && selectedAnswer === option && "border-red-500 bg-red-500/10",
                        answerStatus && selectedAnswer !== option && "opacity-50"
                        )}
                    >
                        <span className={cn("font-medium", getOptionLabelClass(option))}>{option}</span>
                        <div className="flex items-center gap-2">
                            {getOptionIndicator(option)}
                            <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${optionIndex}`} className="sr-only"/>
                        </div>
                    </Label>
                   </motion.div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
