
"use client";

import * as React from 'react';
import { getTermData, type TermDataOutput } from '@/ai/flows/term-flow';
import { getDefinitionData, type DefinitionDataOutput } from '@/ai/flows/definition-flow';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Loader2, Volume2, ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import SlidingCards, { type CardContent } from '@/components/ui/sliding-cards';
import { Badge } from '@/components/ui/badge';

const aiTerms = [
    { term: "Algorithm", definition: "A step-by-step computational procedure.", example: "Decision trees for classification tasks.", "data-ai-hint": "abstract algorithm" },
    { term: "Artificial General Intelligence (AGI)", definition: "Hypothetical AI matching human cognitive abilities.", example: "Sci-fi concepts like sentient robots.", "data-ai-hint": "robot brain" },
    { term: "Autoencoder", definition: "A neural network that compresses data then reconstructs it.", example: "Image denoising, dimensionality reduction.", "data-ai-hint": "neural network" },
    { term: "Backpropagation", definition: "An algorithm that adjusts neural network weights via error calculation.", example: "Training deep learning models.", "data-ai-hint": "network graph" },
    { term: "Bagging", definition: "An ensemble method combining multiple models (bootstrap aggregating).", example: "Random Forests.", "data-ai-hint": "data model" },
    { term: "Batch", definition: "A subset of data processed simultaneously.", example: "Training CNNs with image batches.", "data-ai-hint": "data processing" },
    { term: "Bias (AI)", definition: "Systematic error from flawed assumptions.", example: "Facial recognition failing on dark skin tones.", "data-ai-hint": "data bias" },
    { term: "Boosting", definition: "Sequentially training weak learners to correct errors.", example: "AdaBoost, XGBoost.", "data-ai-hint": "machine learning" },
    { term: "Chatbot", definition: "An AI that simulates human conversation.", example: "Customer service bots.", "data-ai-hint": "chat bot" },
    { term: "Cognitive Computing", definition: "Systems that mimic human reasoning.", example: "IBM Watson.", "data-ai-hint": "cognitive thought" },
    { term: "Computer Vision", definition: "AI that interprets visual information.", example: "Self-driving cars detecting pedestrians.", "data-ai-hint": "computer vision" },
    { term: "Convolutional Neural Network (CNN)", definition: "A deep learning architecture for grid-like data.", example: "Image recognition.", "data-ai-hint": "neural network" },
    { term: "Cross-Validation", definition: "A technique to evaluate model performance.", example: "K-Fold validation.", "data-ai-hint": "data validation" },
    { term: "Data Augmentation", definition: "Artificially expanding datasets.", example: "Flipping/rotating images for training.", "data-ai-hint": "data augmentation" },
    { term: "Data Mining", definition: "Discovering patterns in large datasets.", example: "Market basket analysis.", "data-ai-hint": "data mining" },
    { term: "Decision Boundary", definition: "A surface separating different output classes.", example: "SVM classification.", "data-ai-hint": "decision boundary" },
    { term: "Decision Tree", definition: "A tree-like model of decisions.", example: "Credit risk assessment.", "data-ai-hint": "decision tree" },
    { term: "Deep Learning", definition: "Neural networks with multiple hidden layers.", example: "AlphaGo's gameplay strategy.", "data-ai-hint": "deep learning" },
    { term: "Diffusion Model", definition: "Generative AI that adds/removes noise to create data.", example: "Stable Diffusion image generation.", "data-ai-hint": "diffusion model" },
    { term: "Dropout", definition: "A regularization technique that disables random neurons.", example: "Preventing overfitting in neural networks.", "data-ai-hint": "neural network" },
    { term: "Edge Computing", definition: "Processing data near its source.", example: "Real-time analysis on IoT devices.", "data-ai-hint": "edge computing" },
    { term: "Embedding", definition: "A dense vector representation of discrete variables.", example: "Word2Vec word vectors.", "data-ai-hint": "vector embedding" },
    { term: "Ensemble Learning", definition: "Combining multiple models for better predictions.", example: "Random Forest classifiers.", "data-ai-hint": "ensemble learning" },
    { term: "Epoch", definition: "A full pass through training data.", example: "Training iterations in gradient descent.", "data-ai-hint": "data epoch" },
    { term: "Explainable AI (XAI)", definition: "Making AI decisions interpretable to humans.", example: "LIME for model interpretability.", "data-ai-hint": "explainable ai" },
    { term: "Feature Engineering", definition: "Creating new input variables from raw data.", example: "Extracting day-of-week from timestamps.", "data-ai-hint": "feature engineering" },
    { term: "Fine-Tuning", definition: "Adapting pre-trained models to specific tasks.", example: "Customizing BERT for legal documents.", "data-ai-hint": "fine tuning" },
    { term: "Fuzzy Logic", definition: "Computing with partial truths (0-1 values).", example: "Washing machine water level control.", "data-ai-hint": "fuzzy logic" },
    { term: "Generative Adversarial Network (GAN)", definition: "Two neural networks competing to generate data.", example: "Creating deepfake videos.", "data-ai-hint": "gan network" },
    { term: "Gradient Descent", definition: "An optimization algorithm that minimizes a loss function.", example: "Training linear regression models.", "data-ai-hint": "gradient descent" },
    { term: "Hallucination (AI)", definition: "Generating false information confidently.", example: "ChatGPT citing non-existent studies.", "data-ai-hint": "ai hallucination" },
    { term: "Heuristic", definition: "A problem-solving shortcut not guaranteed to be optimal.", example: "Chess evaluation functions.", "data-ai-hint": "heuristic search" },
    { term: "Hyperparameter", definition: "A configurable parameter set before training.", example: "Learning rate, number of tree layers.", "data-ai-hint": "hyperparameter tuning" },
    { term: "Imbalanced Data", definition: "A dataset where classes have unequal representation.", example: "Fraud detection (99% legitimate transactions).", "data-ai-hint": "imbalanced data" },
    { term: "K-Means Clustering", definition: "An unsupervised algorithm that groups similar data points.", example: "Customer segmentation.", "data-ai-hint": "k-means clustering" },
    { term: "K-Nearest Neighbors (KNN)", definition: "Classification based on the majority vote of nearest neighbors.", example: "Recommender systems.", "data-ai-hint": "knn algorithm" },
    { term: "Latent Space", definition: "A compressed representation of data features.", example: "StyleGAN's image manipulation space.", "data-ai-hint": "latent space" },
    { term: "Learning Rate", definition: "The step size during weight updates in optimization.", example: "Configuring Adam optimizer.", "data-ai-hint": "learning rate" },
    { term: "Long Short-Term Memory (LSTM)", definition: "An RNN architecture with memory cells.", example: "Time-series forecasting.", "data-ai-hint": "lstm network" },
    { term: "Loss Function", definition: "A metric that quantifies model prediction error.", example: "Mean Squared Error for regression.", "data-ai-hint": "loss function" },
    { term: "Machine Learning (ML)", definition: "Systems that learn from data without explicit programming.", example: "Spam email detection.", "data-ai-hint": "machine learning" },
    { term: "Model Drift", definition: "Performance degradation due to changing data patterns.", example: "COVID-era retail demand forecasting failures.", "data-ai-hint": "model drift" },
    { term: "Monte Carlo Method", definition: "Problem-solving using random sampling.", example: "Reinforcement learning value estimation.", "data-ai-hint": "monte carlo" },
    { term: "Multimodal AI", definition: "Processing multiple input types (text, image, audio).", example: "GPT-4V analyzing photos + text.", "data-ai-hint": "multimodal ai" },
    { term: "Naive Bayes", definition: "A probabilistic classifier assuming feature independence.", example: "Document categorization.", "data-ai-hint": "naive bayes" },
    { term: "Natural Language Generation (NLG)", definition: "AI creating human-like text.", example: "Automated financial reports.", "data-ai-hint": "nlg text" },
    { term: "Neural Architecture Search (NAS)", definition: "Automating neural network design.", example: "EfficientNet development.", "data-ai-hint": "neural architecture" },
    { term: "Normalization", definition: "Scaling features to a standard range (e.g., 0-1).", example: "Preparing data for neural networks.", "data-ai-hint": "data normalization" },
    { term: "Optical Character Recognition (OCR)", definition: "Converting images of text to machine-readable format.", example: "Digitizing printed documents.", "data-ai-hint": "ocr technology" },
    { term: "Overfitting", definition: "A model that memorizes training data instead of generalizing.", example: "High training accuracy, low test accuracy.", "data-ai-hint": "overfitting model" },
    { term: "Perceptron", definition: "The simplest neural network unit.", example: "Binary classification.", "data-ai-hint": "perceptron model" },
    { term: "Precision", definition: "The ratio of true positives to predicted positives.", example: "Medical diagnosis reliability.", "data-ai-hint": "precision metric" },
    { term: "Prompt Engineering", definition: "Crafting inputs to guide AI outputs.", example: "'Explain like I'm 5' for simplified answers.", "data-ai-hint": "prompt engineering" },
    { term: "Quantum Machine Learning", definition: "ML algorithms that use quantum computing.", example: "Drug discovery simulations.", "data-ai-hint": "quantum computing" },
    { term: "Random Forest", definition: "An ensemble of decision trees.", example: "Predicting disease outbreaks.", "data-ai-hint": "random forest" },
    { term: "Recommender System", definition: "An algorithm that suggests relevant items.", example: "Netflix movie recommendations.", "data-ai-hint": "recommendation engine" },
    { term: "Recurrent Neural Network (RNN)", definition: "A neural network with temporal memory.", example: "Speech recognition.", "data-ai-hint": "rnn network" },
    { term: "Regression", definition: "Predicting continuous numerical values.", example: "House price estimation.", "data-ai-hint": "regression analysis" },
    { term: "Reinforcement Learning", definition: "Learning through rewards and punishments.", example: "Training autonomous drones.", "data-ai-hint": "reinforcement learning" },
    { term: "Robotic Process Automation (RPA)", definition: "Software that automates repetitive digital tasks.", example: "Invoice data extraction.", "data-ai-hint": "rpa automation" },
    { term: "ROC Curve", definition: "A graphical plot of classifier performance.", example: "Evaluating medical tests.", "data-ai-hint": "roc curve" },
    { term: "Self-Supervised Learning", definition: "Using unlabeled data to create supervision signals.", example: "BERT language modeling.", "data-ai-hint": "self-supervised" },
    { term: "Semantic Segmentation", definition: "Pixel-level image classification.", example: "Autonomous vehicle scene understanding.", "data-ai-hint": "semantic segmentation" },
    { term: "Sentiment Analysis", definition: "Determining the emotional tone in text.", example: "Brand monitoring on social media.", "data-ai-hint": "sentiment analysis" },
    { term: "Siamese Network", definition: "A neural network that compares input similarities.", example: "Face verification systems.", "data-ai-hint": "siamese network" },
    { term: "Speech-to-Text (STT)", definition: "Converting spoken words to written text.", example: "Voice assistants like Siri.", "data-ai-hint": "speech recognition" },
    { term: "Stable Diffusion", definition: "A text-to-image generative model.", example: "Creating marketing visuals from prompts.", "data-ai-hint": "stable diffusion" },
    { term: "Stochastic Gradient Descent (SGD)", definition: "Gradient descent using random data subsets.", example: "Large-scale model training.", "data-ai-hint": "gradient descent" },
    { term: "Supervised Learning", definition: "Training with labeled input-output pairs.", example: "Email spam classification.", "data-ai-hint": "supervised learning" },
    { term: "Support Vector Machine (SVM)", definition: "A classifier that finds optimal hyperplanes between classes.", example: "Handwritten digit recognition.", "data-ai-hint": "svm classifier" },
    { term: "Swarm Intelligence", definition: "The collective behavior of decentralized systems.", example: "Ant colony optimization algorithms.", "data-ai-hint": "swarm intelligence" },
    { term: "Synthetic Data", definition: "Artificially generated training data.", example: "Creating rare medical scenarios.", "data-ai-hint": "synthetic data" },
    { term: "Tensor", definition: "A multi-dimensional data array.", example: "Input for PyTorch models.", "data-ai-hint": "tensor data" },
    { term: "Text-to-Speech (TTS)", definition: "Converting written text to spoken audio.", example: "Audiobook narration.", "data-ai-hint": "tts audio" },
    { term: "Tokenization", definition: "Splitting text into meaningful units.", example: "Breaking sentences into words/subwords.", "data-ai-hint": "text tokenization" },
    { term: "Top-k Sampling", definition: "A decoding method limiting choices to the k best options.", example: "Controlling GPT creativity.", "data-ai-hint": "top-k sampling" },
    { term: "Transfer Learning", definition: "Applying knowledge from one task to another.", example: "Using ImageNet models for medical imaging.", "data-ai-hint": "transfer learning" },
    { term: "Transformer", definition: "An architecture using self-attention mechanisms.", example: "ChatGPT, BERT.", "data-ai-hint": "transformer model" },
    { term: "Underfitting", definition: "A model that is too simple to capture data patterns.", example: "A linear model for complex nonlinear data.", "data-ai-hint": "underfitting model" },
    { term: "Unsupervised Learning", definition: "Finding patterns in unlabeled data.", example: "Customer clustering.", "data-ai-hint": "unsupervised learning" },
    { term: "Validation Set", definition: "Data used to tune hyperparameters.", example: "Preventing overfitting during training.", "data-ai-hint": "validation data" },
    { term: "Vanishing Gradient", definition: "A problem where gradients become too small for training.", example: "Early RNN limitations.", "data-ai-hint": "vanishing gradient" },
    { term: "Variational Autoencoder (VAE)", definition: "A generative model that learns latent distributions.", example: "Anomaly detection in manufacturing.", "data-ai-hint": "vae model" },
    { term: "Weight (AI)", definition: "A parameter defining connection strength in neural networks.", example: "Values adjusted during backpropagation.", "data-ai-hint": "neural weight" },
    { term: "XGBoost", definition: "An optimized gradient boosting library.", example: "Winning Kaggle competition solutions.", "data-ai-hint": "xgboost model" },
    { term: "Zero-Shot Learning", definition: "Predicting unseen classes without training examples.", example: "Classifying new animal species from descriptions.", "data-ai-hint": "zero-shot" }
];

type CardData = Partial<TermDataOutput & DefinitionDataOutput>;

const TermCard = ({ 
    item, 
    cardData,
    isLoadingTerm,
    isLoadingDefinition,
    onTermSpeak,
    onDefinitionSpeak,
 }: { 
    item: typeof aiTerms[0],
    cardData: CardData | null,
    isLoadingTerm: boolean,
    isLoadingDefinition: boolean,
    onTermSpeak: () => void,
    onDefinitionSpeak: () => void,
}) => {
    return (
        <div className="h-full w-full bg-transparent text-white flex flex-col justify-center p-8">
            <h3 className="text-4xl font-bold mb-6 flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onTermSpeak}
                    disabled={isLoadingTerm}
                    className="flex-shrink-0"
                >
                    {isLoadingTerm ? 
                        <Loader2 className="h-6 w-6 animate-spin" /> : 
                        <Volume2 className="h-6 w-6" />
                    }
                    <span className="sr-only">Speak Term</span>
                </Button>
                {item.term}
            </h3>

            <div className="flex items-start gap-4 mb-6">
                <p className="flex-grow text-lg text-white/80">{item.definition}</p>
                 <Button
                    variant="ghost"
                    size="icon"
                    onClick={onDefinitionSpeak}
                    disabled={isLoadingDefinition}
                    className="flex-shrink-0"
                >
                    {isLoadingDefinition ?
                        <Loader2 className="h-6 w-6 animate-spin" /> :
                        <Volume2 className="h-6 w-6" />
                    }
                    <span className="sr-only">Speak Definition in Arabic</span>
                </Button>
            </div>
            
            <div>
                <h4 className="font-semibold text-white mb-2 text-lg">Example:</h4>
                <p className="text-white/80 italic text-base">"{item.example}"</p>
            </div>
            
            {cardData?.termTranslation && (
                 <div className="mt-6">
                    <Badge variant="secondary">Arabic Translation</Badge>
                    <p className="text-2xl mt-2">{cardData.termTranslation}</p>
                    {cardData.definitionTranslation && <p className="text-lg mt-1 text-white/80">{cardData.definitionTranslation}</p>}
                 </div>
            )}
        </div>
    );
};


export default function Home() {
    const { toast } = useToast();
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
    const [cardDataCache, setCardDataCache] = React.useState<Record<string, CardData>>({});
    const [loadingState, setLoadingState] = React.useState({ term: false, definition: false });
    const audioRef = React.useRef<HTMLAudioElement>(null);

    const playAudio = (src: string) => {
        if (audioRef.current && src) {
            audioRef.current.src = src;
            audioRef.current.play();
        }
    };
    
    const handleCardClick = (index: number) => {
        setActiveIndex(index);
    };

    const handleTermSpeak = async () => {
        if (activeIndex === null) return;
        const termItem = aiTerms[activeIndex];
        const cachedData = cardDataCache[termItem.term];

        if (cachedData?.termAudioUri) {
            playAudio(cachedData.termAudioUri);
        } else {
            setLoadingState(prev => ({ ...prev, term: true }));
            try {
                const result = await getTermData({ englishTerm: termItem.term });
                const updatedCache = { ...(cachedData || {}), ...result };
                setCardDataCache(prev => ({...prev, [termItem.term]: updatedCache }));
                playAudio(result.termAudioUri);
            } catch (error) {
                console.error("Failed to get term data:", error);
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Failed to load term audio. Please try again.",
                });
            } finally {
                setLoadingState(prev => ({ ...prev, term: false }));
            }
        }
    };

    const handleDefinitionSpeak = async () => {
        if (activeIndex === null) return;
        const termItem = aiTerms[activeIndex];
        const cachedData = cardDataCache[termItem.term];

        if (cachedData?.definitionAudioUri) {
            playAudio(cachedData.definitionAudioUri);
        } else {
            setLoadingState(prev => ({ ...prev, definition: true }));
            try {
                const result = await getDefinitionData({ englishDefinition: termItem.definition });
                const updatedCache = { ...(cachedData || {}), ...result };
                setCardDataCache(prev => ({...prev, [termItem.term]: updatedCache }));
                playAudio(result.definitionAudioUri);
            } catch (error) {
                console.error("Failed to get definition data:", error);
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Failed to load definition audio. Please try again.",
                });
            } finally {
                setLoadingState(prev => ({ ...prev, definition: false }));
            }
        }
    };

    const handleCloseModal = () => {
        setActiveIndex(null);
    };

    const handleNext = () => {
        if (activeIndex === null) return;
        const nextIndex = (activeIndex + 1) % aiTerms.length;
        setActiveIndex(nextIndex);
    };

    const handlePrevious = () => {
        if (activeIndex === null) return;
        const prevIndex = (activeIndex - 1 + aiTerms.length) % aiTerms.length;
        setActiveIndex(prevIndex);
    };

    const currentItem = activeIndex !== null ? aiTerms[activeIndex] : null;

    const slidingCardsContent: CardContent[] = React.useMemo(() => 
        aiTerms.map(item => ({
            id: item.term,
            title: item.term,
        })), []);

    return (
        <div className="h-full w-full flex flex-col">
            <audio ref={audioRef} />
            <div className="text-center pt-8 pb-4">
                 <h1 className="text-4xl font-bold tracking-tight mb-2">الطريقة الحديثة لتعلم اللغة الإنجليزية</h1>
                 <p className="text-xl text-muted-foreground">استكشف المصطلحات والمفاهيم التفاعلية باستخدام البطاقات التعليمية.</p>
            </div>
            
            <div className="flex-1 w-full p-4 md:p-8 grid place-content-center">
                 <SlidingCards cards={slidingCardsContent} onCardClick={handleCardClick} />
            </div>

            <Dialog open={activeIndex !== null} onOpenChange={(isOpen) => !isOpen && handleCloseModal()}>
                <DialogContent className="w-full max-w-2xl h-[90vh] max-h-[500px] bg-card/80 backdrop-blur-lg border-primary/50 text-white p-0 flex flex-col">
                   {currentItem && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="sr-only">{currentItem.term}</DialogTitle>
                            </DialogHeader>
                            <div className="flex-grow">
                                <TermCard 
                                    item={currentItem}
                                    cardData={cardDataCache[currentItem.term]}
                                    isLoadingTerm={loadingState.term}
                                    isLoadingDefinition={loadingState.definition}
                                    onTermSpeak={handleTermSpeak}
                                    onDefinitionSpeak={handleDefinitionSpeak}
                                />
                            </div>

                            <div className="flex-shrink-0 p-4 border-t border-white/10 flex justify-between items-center">
                                <Button onClick={handlePrevious} size="lg">
                                    <ArrowLeft className="mr-2 h-5 w-5" /> Previous
                                </Button>
                                <DialogClose asChild>
                                  <Button variant="ghost" size="icon">
                                      <X className="h-6 w-6"/>
                                      <span className="sr-only">Close</span>
                                  </Button>
                                </DialogClose>
                                <Button onClick={handleNext} size="lg">
                                    Next <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </>
                   )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
