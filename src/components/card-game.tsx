
"use client";

import React, { useState, useCallback, useRef, useEffect } from 'react';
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
import { Loader2, Volume2, Languages } from "lucide-react";
import { getTermData } from '@/ai/flows/term-flow';
import { getDefinitionData } from '@/ai/flows/definition-flow';
import { useToast } from '@/hooks/use-toast';

export type Word = {
    term: string;
    definition: string;
};

const wordList: Word[] = [
    { term: "Algorithm", definition: "Step-by-step computational procedure" },
    { term: "Artificial General Intelligence (AGI)", definition: "Hypothetical AI matching human cognitive abilities" },
    { term: "Autoencoder", definition: "Neural network compressing data then reconstructing it" },
    { term: "Backpropagation", definition: "Algorithm adjusting neural network weights via error calculation" },
    { term: "Bagging", definition: "Ensemble method combining multiple models (bootstrap aggregating)" },
    { term: "Batch", definition: "Subset of data processed simultaneously" },
    { term: "Bias (AI)", definition: "Systematic error from flawed assumptions" },
    { term: "Boosting", definition: "Sequentially training weak learners to correct errors" },
    { term: "Chatbot", definition: "AI simulating human conversation" },
    { term: "Cognitive Computing", definition: "Systems mimicking human reasoning" },
    { term: "Computer Vision", definition: "AI interpreting visual information" },
    { term: "Convolutional Neural Network (CNN)", definition: "Deep learning architecture for grid-like data" },
    { term: "Cross-Validation", definition: "Technique to evaluate model performance" },
    { term: "Data Augmentation", definition: "Artificially expanding datasets" },
    { term: "Data Mining", definition: "Discovering patterns in large datasets" },
    { term: "Decision Boundary", definition: "Surface separating different output classes" },
    { term: "Decision Tree", definition: "Tree-like model of decisions" },
    { term: "Deep Learning", definition: "Neural networks with multiple hidden layers" },
    { term: "Diffusion Model", definition: "Generative AI adding/removing noise to create data" },
    { term: "Dropout", definition: "Regularization technique disabling random neurons" },
    { term: "Edge Computing", definition: "Processing data near its source" },
    { term: "Embedding", definition: "Dense vector representation of discrete variables" },
    { term: "Ensemble Learning", definition: "Combining multiple models for better predictions" },
    { term: "Epoch", definition: "Full pass through training data" },
    { term: "Explainable AI (XAI)", definition: "Making AI decisions interpretable to humans" },
    { term: "Feature Engineering", definition: "Creating new input variables from raw data" },
    { term: "Fine-Tuning", definition: "Adapting pre-trained models to specific tasks" },
    { term: "Fuzzy Logic", definition: "Computing with partial truths (0-1 values)" },
    { term: "Generative Adversarial Network (GAN)", definition: "Two neural networks competing to generate data" },
    { term: "Gradient Descent", definition: "Optimization algorithm minimizing loss function" },
    { term: "Hallucination (AI)", definition: "Generating false information confidently" },
    { term: "Heuristic", definition: "Problem-solving shortcut not guaranteed to be optimal" },
    { term: "Hyperparameter", definition: "Configurable parameter set before training" },
    { term: "Imbalanced Data", definition: "Dataset where classes have unequal representation" },
    { term: "K-Means Clustering", definition: "Unsupervised algorithm grouping similar data points" },
    { term: "K-Nearest Neighbors (KNN)", definition: "Classification based on majority vote of nearest neighbors" },
    { term: "Latent Space", definition: "Compressed representation of data features" },
    { term: "Learning Rate", definition: "Step size during weight updates in optimization" },
    { term: "Long Short-Term Memory (LSTM)", definition: "RNN architecture with memory cells" },
    { term: "Loss Function", definition: "Metric quantifying model prediction error" },
    { term: "Machine Learning (ML)", definition: "Systems learning from data without explicit programming" },
    { term: "Model Drift", definition: "Performance degradation due to changing data patterns" },
    { term: "Monte Carlo Method", definition: "Problem-solving using random sampling" },
    { term: "Multimodal AI", definition: "Processing multiple input types (text, image, audio)" },
    { term: "Naive Bayes", definition: "Probabilistic classifier assuming feature independence" },
    { term: "Natural Language Generation (NLG)", definition: "AI creating human-like text" },
    { term: "Neural Architecture Search (NAS)", definition: "Automating neural network design" },
    { term: "Normalization", definition: "Scaling features to standard range (e.g., 0-1)" },
    { term: "Optical Character Recognition (OCR)", definition: "Converting images of text to machine-readable format" },
    { term: "Overfitting", definition: "Model memorizing training data instead of generalizing" },
    { term: "Perceptron", definition: "Simplest neural network unit" },
    { term: "Precision", definition: "Ratio of true positives to predicted positives" },
    { term: "Prompt Engineering", definition: "Crafting inputs to guide AI outputs" },
    { term: "Quantum Machine Learning", definition: "ML algorithms using quantum computing" },
    { term: "Random Forest", definition: "Ensemble of decision trees" },
    { term: "Recommender System", definition: "Algorithm suggesting relevant items" },
    { term: "Recurrent Neural Network (RNN)", definition: "Neural network with temporal memory" },
    { term: "Regression", definition: "Predicting continuous numerical values" },
    { term: "Reinforcement Learning", definition: "Learning through rewards/punishments" },
    { term: "Robotic Process Automation (RPA)", definition: "Software automating repetitive digital tasks" },
    { term: "ROC Curve", definition: "Graphical plot of classifier performance" },
    { term: "Self-Supervised Learning", definition: "Using unlabeled data to create supervision signals" },
    { term: "Semantic Segmentation", definition: "Pixel-level image classification" },
    { term: "Sentiment Analysis", definition: "Determining emotional tone in text" },
    { term: "Siamese Network", definition: "Neural network comparing input similarities" },
    { term: "Speech-to-Text (STT)", definition: "Converting spoken words to written text" },
    { term: "Stable Diffusion", definition: "Text-to-image generative model" },
    { term: "Stochastic Gradient Descent (SGD)", definition: "Gradient descent using random data subsets" },
    { term: "Supervised Learning", definition: "Training with labeled input-output pairs" },
    { term: "Support Vector Machine (SVM)", definition: "Classifier finding optimal hyperplanes between classes" },
    { term: "Swarm Intelligence", definition: "Collective behavior of decentralized systems" },
    { term: "Synthetic Data", definition: "Artificially generated training data" },
    { term: "Tensor", definition: "Multi-dimensional data array" },
    { term: "Text-to-Speech (TTS)", definition: "Converting written text to spoken audio" },
    { term: "Tokenization", definition: "Splitting text into meaningful units" },
    { term: "Top-k Sampling", definition: "Decoding method limiting choices to k best options" },
    { term: "Transfer Learning", definition: "Applying knowledge from one task to another" },
    { term: "Transformer", definition: "Architecture using self-attention mechanisms" },
    { term: "Underfitting", definition: "Model too simple to capture data patterns" },
    { term: "Unsupervised Learning", definition: "Finding patterns in unlabeled data" },
    { term: "Validation Set", definition: "Data used to tune hyperparameters" },
    { term: "Vanishing Gradient", definition: "Problem where gradients become too small for training" },
    { term: "Variational Autoencoder (VAE)", definition: "Generative model learning latent distributions" },
    { term: "Weight (AI)", definition: "Parameter defining connection strength in neural networks" },
    { term: "XGBoost", definition: "Optimized gradient boosting library" },
    { term: "Zero-Shot Learning", definition: "Predicting unseen classes without training examples" },
];

type CardGameProps = {
    onGenerateTest: (words: Word[]) => void;
    isGeneratingTest: boolean;
    onNewWords: (words: Word[]) => void;
};

export function CardGame({ onGenerateTest, isGeneratingTest, onNewWords }: CardGameProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState<null | 'term' | 'definition'>(null);
  const [translatedTerm, setTranslatedTerm] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();
  const [viewedWordsInSession, setViewedWordsInSession] = useState<Word[]>([]);
  
  const currentCard = wordList[currentIndex];

  const handleNextCard = () => {
    // Add current card to session's viewed words, avoiding duplicates
    if (!viewedWordsInSession.find(w => w.term === currentCard.term)) {
        const newViewedWords = [...viewedWordsInSession, currentCard];
        setViewedWordsInSession(newViewedWords);
        onNewWords([currentCard]); // Notify parent of the new word

        if (newViewedWords.length >= 10) {
            onGenerateTest(newViewedWords);
            setViewedWordsInSession([]); // Reset for next batch
            setIsOpen(false); // Close dialog
        }
    }
    
    // Move to next card
    const newIndex = (currentIndex + 1) % wordList.length;
    setCurrentIndex(newIndex);
    setTranslatedTerm('');
  };

  const playAudio = (audioUri: string) => {
    if (audioRef.current) {
        audioRef.current.src = audioUri;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }
  };

  const handleSpeakTerm = async (englishTerm: string) => {
      setIsLoading('term');
      try {
          const { termTranslation, termAudioUri } = await getTermData({ englishTerm });
          setTranslatedTerm(termTranslation);
          playAudio(termAudioUri);
      } catch (error) {
          console.error("Error getting term data:", error);
          toast({ variant: 'destructive', title: "خطأ في الشبكة", description: "فشل في جلب بيانات المصطلح." });
      } finally {
          setIsLoading(null);
      }
  };

  const handleSpeakDefinition = async (englishDefinition: string) => {
      setIsLoading('definition');
      try {
          const { definitionAudioUri } = await getDefinitionData({ englishDefinition });
          playAudio(definitionAudioUri);
      } catch (error) {
          console.error("Error getting definition data:", error);
          toast({ variant: 'destructive', title: "خطأ في الشبكة", description: "فشل في جلب بيانات الشرح." });
      } finally {
          setIsLoading(null);
      }
  };
  
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if(open) {
        // Reset session counters when game starts
        setViewedWordsInSession([]);
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button disabled={isGeneratingTest}>
             {isGeneratingTest ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
             {isGeneratingTest ? "جاري إنشاء الاختبار..." : "ابدأ اللعبة"}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg bg-card/50 backdrop-blur-lg border-border/30" dir="ltr">
          <DialogHeader>
            <DialogTitle>لعبة البطاقات التعليمية ({viewedWordsInSession.length}/10)</DialogTitle>
            <DialogDescription>
              انقر على أيقونة السماعة لسماع النطق. انقر على "التالي" للمتابعة.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Card className="min-h-[250px] flex flex-col justify-center items-center text-center p-6 bg-transparent border-0 shadow-none">
              <CardContent className="flex flex-col items-center justify-center gap-4 w-full">
                 <div className="flex items-center gap-2">
                  <h2 className="text-3xl font-bold text-primary-foreground">{currentCard.term}</h2>
                   <Button variant="ghost" size="icon" onClick={() => handleSpeakTerm(currentCard.term)} disabled={isLoading === 'term'}>
                    {isLoading === 'term' ? <Loader2 className="h-6 w-6 animate-spin" /> : <Volume2 className="h-6 w-6 text-accent" />}
                    <span className="sr-only">Speak term</span>
                  </Button>
                </div>
                {translatedTerm && (
                  <div className="flex items-center gap-2 text-accent text-lg font-semibold">
                      <Languages className="h-5 w-5"/> 
                      <span>{translatedTerm}</span>
                  </div>
                )}
                <div className="flex items-start gap-2 text-left mt-4">
                    <p className="text-muted-foreground flex-1">{currentCard.definition}</p>
                    <Button variant="ghost" size="icon" onClick={() => handleSpeakDefinition(currentCard.definition)} disabled={isLoading === 'definition'}>
                        {isLoading === 'definition' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5 text-accent" />}
                        <span className="sr-only">Speak definition</span>
                    </Button>
                </div>

              </CardContent>
            </Card>
          </div>
          <DialogFooter className="sm:justify-between gap-2">
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                إغلاق
              </Button>
            </DialogClose>
            <Button onClick={handleNextCard}>
              التالي
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <audio ref={audioRef} className="hidden" />
    </>
  );
}

    