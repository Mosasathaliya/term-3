
"use client";

import * as React from 'react';
import ScrollStack, { ScrollStackCard } from "@/components/scroll-stack";
import { generateSpeech } from '@/ai/flows/tts-flow';
import { translateToArabic } from '@/ai/flows/translate-flow';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Loader2, Volume2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const aiTerms = [
    { term: "Algorithm", definition: "A step-by-step computational procedure.", "data-ai-hint": "abstract algorithm" },
    { term: "Artificial General Intelligence (AGI)", definition: "Hypothetical AI matching human cognitive abilities.", "data-ai-hint": "robot brain" },
    { term: "Autoencoder", definition: "A neural network that compresses data then reconstructs it.", "data-ai-hint": "neural network" },
    { term: "Backpropagation", definition: "An algorithm that adjusts neural network weights via error calculation.", "data-ai-hint": "network graph" },
    { term: "Bagging", definition: "An ensemble method combining multiple models (bootstrap aggregating).", "data-ai-hint": "data model" },
    { term: "Batch", definition: "A subset of data processed simultaneously.", "data-ai-hint": "data processing" },
    { term: "Bias (AI)", definition: "Systematic error from flawed assumptions.", "data-ai-hint": "data bias" },
    { term: "Boosting", definition: "Sequentially training weak learners to correct errors.", "data-ai-hint": "machine learning" },
    { term: "Chatbot", definition: "An AI that simulates human conversation.", "data-ai-hint": "chat bot" },
    { term: "Cognitive Computing", definition: "Systems that mimic human reasoning.", "data-ai-hint": "cognitive thought" },
    { term: "Computer Vision", definition: "AI that interprets visual information.", "data-ai-hint": "computer vision" },
    { term: "Convolutional Neural Network (CNN)", definition: "A deep learning architecture for grid-like data.", "data-ai-hint": "neural network" },
    { term: "Cross-Validation", definition: "A technique to evaluate model performance.", "data-ai-hint": "data validation" },
    { term: "Data Augmentation", definition: "Artificially expanding datasets.", "data-ai-hint": "data augmentation" },
    { term: "Data Mining", definition: "Discovering patterns in large datasets.", "data-ai-hint": "data mining" },
    { term: "Decision Boundary", definition: "A surface separating different output classes.", "data-ai-hint": "decision boundary" },
    { term: "Decision Tree", definition: "A tree-like model of decisions.", "data-ai-hint": "decision tree" },
    { term: "Deep Learning", definition: "Neural networks with multiple hidden layers.", "data-ai-hint": "deep learning" },
    { term: "Diffusion Model", definition: "Generative AI that adds/removes noise to create data.", "data-ai-hint": "diffusion model" },
    { term: "Dropout", definition: "A regularization technique that disables random neurons.", "data-ai-hint": "neural network" },
    { term: "Edge Computing", definition: "Processing data near its source.", "data-ai-hint": "edge computing" },
    { term: "Embedding", definition: "A dense vector representation of discrete variables.", "data-ai-hint": "vector embedding" },
    { term: "Ensemble Learning", definition: "Combining multiple models for better predictions.", "data-ai-hint": "ensemble learning" },
    { term: "Epoch", definition: "A full pass through training data.", "data-ai-hint": "data epoch" },
    { term: "Explainable AI (XAI)", definition: "Making AI decisions interpretable to humans.", "data-ai-hint": "explainable ai" },
    { term: "Feature Engineering", definition: "Creating new input variables from raw data.", "data-ai-hint": "feature engineering" },
    { term: "Fine-Tuning", definition: "Adapting pre-trained models to specific tasks.", "data-ai-hint": "fine tuning" },
    { term: "Fuzzy Logic", definition: "Computing with partial truths (0-1 values).", "data-ai-hint": "fuzzy logic" },
    { term: "Generative Adversarial Network (GAN)", definition: "Two neural networks competing to generate data.", "data-ai-hint": "gan network" },
    { term: "Gradient Descent", definition: "An optimization algorithm that minimizes a loss function.", "data-ai-hint": "gradient descent" },
    { term: "Hallucination (AI)", definition: "Generating false information confidently.", "data-ai-hint": "ai hallucination" },
    { term: "Heuristic", definition: "A problem-solving shortcut not guaranteed to be optimal.", "data-ai-hint": "heuristic search" },
    { term: "Hyperparameter", definition: "A configurable parameter set before training.", "data-ai-hint": "hyperparameter tuning" },
    { term: "Imbalanced Data", definition: "A dataset where classes have unequal representation.", "data-ai-hint": "imbalanced data" },
    { term: "K-Means Clustering", definition: "An unsupervised algorithm that groups similar data points.", "data-ai-hint": "k-means clustering" },
    { term: "K-Nearest Neighbors (KNN)", definition: "Classification based on the majority vote of nearest neighbors.", "data-ai-hint": "knn algorithm" },
    { term: "Latent Space", definition: "A compressed representation of data features.", "data-ai-hint": "latent space" },
    { term: "Learning Rate", definition: "The step size during weight updates in optimization.", "data-ai-hint": "learning rate" },
    { term: "Long Short-Term Memory (LSTM)", definition: "An RNN architecture with memory cells.", "data-ai-hint": "lstm network" },
    { term: "Loss Function", definition: "A metric that quantifies model prediction error.", "data-ai-hint": "loss function" },
    { term: "Machine Learning (ML)", definition: "Systems that learn from data without explicit programming.", "data-ai-hint": "machine learning" },
    { term: "Model Drift", definition: "Performance degradation due to changing data patterns.", "data-ai-hint": "model drift" },
    { term: "Monte Carlo Method", definition: "Problem-solving using random sampling.", "data-ai-hint": "monte carlo" },
    { term: "Multimodal AI", definition: "Processing multiple input types (text, image, audio).", "data-ai-hint": "multimodal ai" },
    { term: "Naive Bayes", definition: "A probabilistic classifier assuming feature independence.", "data-ai-hint": "naive bayes" },
    { term: "Natural Language Generation (NLG)", definition: "AI creating human-like text.", "data-ai-hint": "nlg text" },
    { term: "Neural Architecture Search (NAS)", definition: "Automating neural network design.", "data-ai-hint": "neural architecture" },
    { term: "Normalization", definition: "Scaling features to a standard range (e.g., 0-1).", "data-ai-hint": "data normalization" },
    { term: "Optical Character Recognition (OCR)", definition: "Converting images of text to machine-readable format.", "data-ai-hint": "ocr technology" },
    { term: "Overfitting", definition: "A model that memorizes training data instead of generalizing.", "data-ai-hint": "overfitting model" },
    { term: "Perceptron", definition: "The simplest neural network unit.", "data-ai-hint": "perceptron model" },
    { term: "Precision", definition: "The ratio of true positives to predicted positives.", "data-ai-hint": "precision metric" },
    { term: "Prompt Engineering", definition: "Crafting inputs to guide AI outputs.", "data-ai-hint": "prompt engineering" },
    { term: "Quantum Machine Learning", definition: "ML algorithms that use quantum computing.", "data-ai-hint": "quantum computing" },
    { term: "Random Forest", definition: "An ensemble of decision trees.", "data-ai-hint": "random forest" },
    { term: "Recommender System", definition: "An algorithm that suggests relevant items.", "data-ai-hint": "recommendation engine" },
    { term: "Recurrent Neural Network (RNN)", definition: "A neural network with temporal memory.", "data-ai-hint": "rnn network" },
    { term: "Regression", definition: "Predicting continuous numerical values.", "data-ai-hint": "regression analysis" },
    { term: "Reinforcement Learning", definition: "Learning through rewards and punishments.", "data-ai-hint": "reinforcement learning" },
    { term: "Robotic Process Automation (RPA)", definition: "Software that automates repetitive digital tasks.", "data-ai-hint": "rpa automation" },
    { term: "ROC Curve", definition: "A graphical plot of classifier performance.", "data-ai-hint": "roc curve" },
    { term: "Self-Supervised Learning", definition: "Using unlabeled data to create supervision signals.", "data-ai-hint": "self-supervised" },
    { term: "Semantic Segmentation", definition: "Pixel-level image classification.", "data-ai-hint": "semantic segmentation" },
    { term: "Sentiment Analysis", definition: "Determining the emotional tone in text.", "data-ai-hint": "sentiment analysis" },
    { term: "Siamese Network", definition: "A neural network that compares input similarities.", "data-ai-hint": "siamese network" },
    { term: "Speech-to-Text (STT)", definition: "Converting spoken words to written text.", "data-ai-hint": "speech recognition" },
    { term: "Stable Diffusion", definition: "A text-to-image generative model.", "data-ai-hint": "stable diffusion" },
    { term: "Stochastic Gradient Descent (SGD)", definition: "Gradient descent using random data subsets.", "data-ai-hint": "gradient descent" },
    { term: "Supervised Learning", definition: "Training with labeled input-output pairs.", "data-ai-hint": "supervised learning" },
    { term: "Support Vector Machine (SVM)", definition: "A classifier that finds optimal hyperplanes between classes.", "data-ai-hint": "svm classifier" },
    { term: "Swarm Intelligence", definition: "The collective behavior of decentralized systems.", "data-ai-hint": "swarm intelligence" },
    { term: "Synthetic Data", definition: "Artificially generated training data.", "data-ai-hint": "synthetic data" },
    { term: "Tensor", definition: "A multi-dimensional data array.", "data-ai-hint": "tensor data" },
    { term: "Text-to-Speech (TTS)", definition: "Converting written text to spoken audio.", "data-ai-hint": "tts audio" },
    { term: "Tokenization", definition: "Splitting text into meaningful units.", "data-ai-hint": "text tokenization" },
    { term: "Top-k Sampling", definition: "A decoding method limiting choices to the k best options.", "data-ai-hint": "top-k sampling" },
    { term: "Transfer Learning", definition: "Applying knowledge from one task to another.", "data-ai-hint": "transfer learning" },
    { term: "Transformer", definition: "An architecture using self-attention mechanisms.", "data-ai-hint": "transformer model" },
    { term: "Underfitting", definition: "A model that is too simple to capture data patterns.", "data-ai-hint": "underfitting model" },
    { term: "Unsupervised Learning", definition: "Finding patterns in unlabeled data.", "data-ai-hint": "unsupervised learning" },
    { term: "Validation Set", definition: "Data used to tune hyperparameters.", "data-ai-hint": "validation data" },
    { term: "Vanishing Gradient", definition: "A problem where gradients become too small for training.", "data-ai-hint": "vanishing gradient" },
    { term: "Variational Autoencoder (VAE)", definition: "A generative model that learns latent distributions.", "data-ai-hint": "vae model" },
    { term: "Weight (AI)", definition: "A parameter defining connection strength in neural networks.", "data-ai-hint": "neural weight" },
    { term: "XGBoost", definition: "An optimized gradient boosting library.", "data-ai-hint": "xgboost model" },
    { term: "Zero-Shot Learning", definition: "Predicting unseen classes without training examples.", "data-ai-hint": "zero-shot" }
];

const colors = ["#0f4c5c", "#e36414", "#0077b6", "#fb8500", "#588157"];

const CardContent = ({ term, definition }: { term: string, definition: string }) => {
    const { toast } = useToast();
    const [activeAudio, setActiveAudio] = React.useState<HTMLAudioElement | null>(null);
    const [translation, setTranslation] = React.useState<string | null>(null);
    const [loadingState, setLoadingState] = React.useState({
        pronunciation: false,
        translation: false,
        arabicSpeech: false,
    });

    const playAudio = (audio: HTMLAudioElement) => {
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        audio.play();
        setActiveAudio(audio);
    };

    const handlePronounce = async () => {
        setLoadingState(prev => ({...prev, pronunciation: true}));
        try {
            const result = await generateSpeech({ text: term, voice: 'english-male' });
            playAudio(new Audio(result.audioDataUri));
        } catch (error) {
            console.error("Pronunciation failed:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to pronounce word." });
        } finally {
            setLoadingState(prev => ({...prev, pronunciation: false}));
        }
    };
    
    const handleTranslate = async () => {
        setLoadingState(prev => ({...prev, translation: true}));
        try {
            const result = await translateToArabic({ text: term });
            setTranslation(result.translation);
        } catch (error) {
            console.error("Translation failed:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to translate word." });
        } finally {
            setLoadingState(prev => ({...prev, translation: false}));
        }
    };
    
    const handleArabicSpeech = async () => {
        setLoadingState(prev => ({...prev, arabicSpeech: true}));
        try {
            const result = await generateSpeech({ text: definition, voice: 'arabic-female' });
            playAudio(new Audio(result.audioDataUri));
        } catch (error) {
            console.error("Arabic speech generation failed:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to generate Arabic audio." });
        } finally {
            setLoadingState(prev => ({...prev, arabicSpeech: false}));
        }
    };


    return (
        <div className="max-w-lg">
            <Popover onOpenChange={(open) => {
                if(open && !translation) {
                    handleTranslate();
                }
            }}>
                <PopoverTrigger asChild>
                    <h3 
                        className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-4 cursor-pointer hover:text-primary transition-colors"
                        onClick={handlePronounce}
                    >
                         {loadingState.pronunciation ? <Loader2 className="inline-block mr-2 h-8 w-8 animate-spin" /> : null}
                        {term}
                    </h3>
                </PopoverTrigger>
                <PopoverContent className="w-auto bg-card text-card-foreground">
                    {loadingState.translation ? <Loader2 className="h-5 w-5 animate-spin" /> : <p className="text-lg">{translation}</p>}
                </PopoverContent>
            </Popover>

            <div className="flex items-start gap-4">
                 <p className="flex-grow text-lg text-white/80">{definition}</p>
                 <Button variant="ghost" size="icon" onClick={handleArabicSpeech} disabled={loadingState.arabicSpeech}>
                     {loadingState.arabicSpeech ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5 text-white" />}
                     <span className="sr-only">Speak in Arabic</span>
                 </Button>
            </div>
        </div>
    );
};


const generateCards = (): ScrollStackCard[] => {
    const generatedCards: ScrollStackCard[] = [];
    aiTerms.forEach((item, index) => {
        generatedCards.push({
            id: `term-${index}`,
            title: item.term,
            subtitle: item.definition,
            badge: "AI Term",
            color: colors[index % colors.length],
            'data-ai-hint': item['data-ai-hint'],
            content: <CardContent term={item.term} definition={item.definition} />
        });

        if ((index + 1) % 10 === 0) {
            generatedCards.push({
                id: `test-${index}`,
                title: "اختبار للتواصل",
                subtitle: "اختبر معلوماتك وتواصل معنا.",
                badge: "اختبار",
                color: "#8B0000",
                'data-ai-hint': "contact test"
            });
        }
    });
    return generatedCards;
};

export default function Home() {
    const { toast } = useToast();
    const [cards] = React.useState(generateCards);
    const [activeAudio, setActiveAudio] = React.useState<HTMLAudioElement | null>(null);
    const spokenIndexes = React.useRef(new Set<number>());

    const handleSpeak = React.useCallback(async (text: string) => {
        try {
            const result = await generateSpeech({ text, voice: 'english-male' });
            const audio = new Audio(result.audioDataUri);
            
            if (activeAudio) {
                activeAudio.pause();
                activeAudio.currentTime = 0;
            }

            audio.play();
            setActiveAudio(audio);
        } catch (error) {
            console.error("Speech generation failed:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to generate audio.",
            });
        }
    }, [activeAudio, toast]);

    const onCardChange = React.useCallback((index: number) => {
        if (spokenIndexes.current.has(index)) {
            return;
        }
        
        const card = cards[index];
        if (card && card.badge !== 'اختبار') {
            spokenIndexes.current.add(index);
            handleSpeak(card.title);
        }
    }, [cards, handleSpeak]);

    return (
        <div className="h-[calc(100vh-theme(spacing.24))] flex flex-col">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">الطريقة الحديثة لتعلم اللغة الإنجليزية</h1>
            </div>
            <div className="flex-1 flex items-center justify-center mt-4">
                <ScrollStack 
                    cards={cards} 
                    backgroundColor="bg-transparent"
                    onCardChange={onCardChange}
                />
            </div>
        </div>
    );
}
