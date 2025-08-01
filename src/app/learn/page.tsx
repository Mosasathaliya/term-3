
"use client";

import * as React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { generateSpeech } from '@/ai/flows/tts-flow';
import { translateToArabic } from '@/ai/flows/translate-flow';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const aiTerms = [
    { term: "Algorithm", definition: "A step-by-step computational procedure.", example: "Decision trees for classification tasks." },
    { term: "Artificial General Intelligence (AGI)", definition: "Hypothetical AI matching human cognitive abilities.", example: "Sci-fi concepts like sentient robots." },
    { term: "Autoencoder", definition: "A neural network that compresses data then reconstructs it.", example: "Image denoising, dimensionality reduction." },
    { term: "Backpropagation", definition: "An algorithm that adjusts neural network weights via error calculation.", example: "Training deep learning models." },
    { term: "Bagging", definition: "An ensemble method combining multiple models (bootstrap aggregating).", example: "Random Forests." },
    { term: "Batch", definition: "A subset of data processed simultaneously.", example: "Training CNNs with image batches." },
    { term: "Bias (AI)", definition: "Systematic error from flawed assumptions.", example: "Facial recognition failing on dark skin tones." },
    { term: "Boosting", definition: "Sequentially training weak learners to correct errors.", example: "AdaBoost, XGBoost." },
    { term: "Chatbot", definition: "An AI that simulates human conversation.", example: "Customer service bots." },
    { term: "Cognitive Computing", definition: "Systems that mimic human reasoning.", example: "IBM Watson." },
    { term: "Computer Vision", definition: "AI that interprets visual information.", example: "Self-driving cars detecting pedestrians." },
    { term: "Convolutional Neural Network (CNN)", definition: "A deep learning architecture for grid-like data.", example: "Image recognition." },
    { term: "Cross-Validation", definition: "A technique to evaluate model performance.", example: "K-Fold validation." },
    { term: "Data Augmentation", definition: "Artificially expanding datasets.", example: "Flipping/rotating images for training." },
    { term: "Data Mining", definition: "Discovering patterns in large datasets.", example: "Market basket analysis." },
    { term: "Decision Boundary", definition: "A surface separating different output classes.", example: "SVM classification." },
    { term: "Decision Tree", definition: "A tree-like model of decisions.", example: "Credit risk assessment." },
    { term: "Deep Learning", definition: "Neural networks with multiple hidden layers.", example: "AlphaGo's gameplay strategy." },
    { term: "Diffusion Model", definition: "Generative AI that adds/removes noise to create data.", example: "Stable Diffusion image generation." },
    { term: "Dropout", definition: "A regularization technique that disables random neurons.", example: "Preventing overfitting in neural networks." },
    { term: "Edge Computing", definition: "Processing data near its source.", example: "Real-time analysis on IoT devices." },
    { term: "Embedding", definition: "A dense vector representation of discrete variables.", example: "Word2Vec word vectors." },
    { term: "Ensemble Learning", definition: "Combining multiple models for better predictions.", example: "Random Forest classifiers." },
    { term: "Epoch", definition: "A full pass through training data.", example: "Training iterations in gradient descent." },
    { term: "Explainable AI (XAI)", definition: "Making AI decisions interpretable to humans.", example: "LIME for model interpretability." },
    { term: "Feature Engineering", definition: "Creating new input variables from raw data.", example: "Extracting day-of-week from timestamps." },
    { term: "Fine-Tuning", definition: "Adapting pre-trained models to specific tasks.", example: "Customizing BERT for legal documents." },
    { term: "Fuzzy Logic", definition: "Computing with partial truths (0-1 values).", example: "Washing machine water level control." },
    { term: "Generative Adversarial Network (GAN)", definition: "Two neural networks competing to generate data.", example: "Creating deepfake videos." },
    { term: "Gradient Descent", definition: "An optimization algorithm that minimizes a loss function.", example: "Training linear regression models." },
    { term: "Hallucination (AI)", definition: "Generating false information confidently.", example: "ChatGPT citing non-existent studies." },
    { term: "Heuristic", definition: "A problem-solving shortcut not guaranteed to be optimal.", example: "Chess evaluation functions." },
    { term: "Hyperparameter", definition: "A configurable parameter set before training.", example: "Learning rate, number of tree layers." },
    { term: "Imbalanced Data", definition: "A dataset where classes have unequal representation.", example: "Fraud detection (99% legitimate transactions)." },
    { term: "K-Means Clustering", definition: "An unsupervised algorithm that groups similar data points.", example: "Customer segmentation." },
    { term: "K-Nearest Neighbors (KNN)", definition: "Classification based on the majority vote of nearest neighbors.", example: "Recommender systems." },
    { term: "Latent Space", definition: "A compressed representation of data features.", example: "StyleGAN's image manipulation space." },
    { term: "Learning Rate", definition: "The step size during weight updates in optimization.", example: "Configuring Adam optimizer." },
    { term: "Long Short-Term Memory (LSTM)", definition: "An RNN architecture with memory cells.", example: "Time-series forecasting." },
    { term: "Loss Function", definition: "A metric that quantifies model prediction error.", example: "Mean Squared Error for regression." },
    { term: "Machine Learning (ML)", definition: "Systems that learn from data without explicit programming.", example: "Spam email detection." },
    { term: "Model Drift", definition: "Performance degradation due to changing data patterns.", example: "COVID-era retail demand forecasting failures." },
    { term: "Monte Carlo Method", definition: "Problem-solving using random sampling.", example: "Reinforcement learning value estimation." },
    { term: "Multimodal AI", definition: "Processing multiple input types (text, image, audio).", example: "GPT-4V analyzing photos + text." },
    { term: "Naive Bayes", definition: "A probabilistic classifier assuming feature independence.", example: "Document categorization." },
    { term: "Natural Language Generation (NLG)", definition: "AI creating human-like text.", example: "Automated financial reports." },
    { term: "Neural Architecture Search (NAS)", definition: "Automating neural network design.", example: "EfficientNet development." },
    { term: "Normalization", definition: "Scaling features to a standard range (e.g., 0-1).", example: "Preparing data for neural networks." },
    { term: "Optical Character Recognition (OCR)", definition: "Converting images of text to machine-readable format.", example: "Digitizing printed documents." },
    { term: "Overfitting", definition: "A model that memorizes training data instead of generalizing.", example: "High training accuracy, low test accuracy." },
    { term: "Perceptron", definition: "The simplest neural network unit.", example: "Binary classification." },
    { term: "Precision", definition: "The ratio of true positives to predicted positives.", example: "Medical diagnosis reliability." },
    { term: "Prompt Engineering", definition: "Crafting inputs to guide AI outputs.", example: "'Explain like I'm 5' for simplified answers." },
    { term: "Quantum Machine Learning", definition: "ML algorithms that use quantum computing.", example: "Drug discovery simulations." },
    { term: "Random Forest", definition: "An ensemble of decision trees.", example: "Predicting disease outbreaks." },
    { term: "Recommender System", definition: "An algorithm that suggests relevant items.", example: "Netflix movie recommendations." },
    { term: "Recurrent Neural Network (RNN)", definition: "A neural network with temporal memory.", example: "Speech recognition." },
    { term: "Regression", definition: "Predicting continuous numerical values.", example: "House price estimation." },
    { term: "Reinforcement Learning", definition: "Learning through rewards and punishments.", example: "Training autonomous drones." },
    { term: "Robotic Process Automation (RPA)", definition: "Software that automates repetitive digital tasks.", example: "Invoice data extraction." },
    { term: "ROC Curve", definition: "A graphical plot of classifier performance.", example: "Evaluating medical tests." },
    { term: "Self-Supervised Learning", definition: "Using unlabeled data to create supervision signals.", example: "BERT language modeling." },
    { term: "Semantic Segmentation", definition: "Pixel-level image classification.", example: "Autonomous vehicle scene understanding." },
    { term: "Sentiment Analysis", definition: "Determining the emotional tone in text.", example: "Brand monitoring on social media." },
    { term: "Siamese Network", definition: "A neural network that compares input similarities.", example: "Face verification systems." },
    { term: "Speech-to-Text (STT)", definition: "Converting spoken words to written text.", example: "Voice assistants like Siri." },
    { term: "Stable Diffusion", definition: "A text-to-image generative model.", example: "Creating marketing visuals from prompts." },
    { term: "Stochastic Gradient Descent (SGD)", definition: "Gradient descent using random data subsets.", example: "Large-scale model training." },
    { term: "Supervised Learning", definition: "Training with labeled input-output pairs.", example: "Email spam classification." },
    { term: "Support Vector Machine (SVM)", definition: "A classifier that finds optimal hyperplanes between classes.", example: "Handwritten digit recognition." },
    { term: "Swarm Intelligence", definition: "The collective behavior of decentralized systems.", example: "Ant colony optimization algorithms." },
    { term: "Synthetic Data", definition: "Artificially generated training data.", example: "Creating rare medical scenarios." },
    { term: "Tensor", definition: "A multi-dimensional data array.", example: "Input for PyTorch models." },
    { term: "Text-to-Speech (TTS)", definition: "Converting written text to spoken audio.", example: "Audiobook narration." },
    { term: "Tokenization", definition: "Splitting text into meaningful units.", example: "Breaking sentences into words/subwords." },
    { term: "Top-k Sampling", definition: "A decoding method limiting choices to the k best options.", example: "Controlling GPT creativity." },
    { term: "Transfer Learning", definition: "Applying knowledge from one task to another.", example: "Using ImageNet models for medical imaging." },
    { term: "Transformer", definition: "An architecture using self-attention mechanisms.", example: "ChatGPT, BERT." },
    { term: "Underfitting", definition: "A model that is too simple to capture data patterns.", example: "A linear model for complex nonlinear data." },
    { term: "Unsupervised Learning", definition: "Finding patterns in unlabeled data.", example: "Customer clustering." },
    { term: "Validation Set", definition: "Data used to tune hyperparameters.", example: "Preventing overfitting during training." },
    { term: "Vanishing Gradient", definition: "A problem where gradients become too small for training.", example: "Early RNN limitations." },
    { term: "Variational Autoencoder (VAE)", definition: "A generative model that learns latent distributions.", example: "Anomaly detection in manufacturing." },
    { term: "Weight (AI)", definition: "A parameter defining connection strength in neural networks.", example: "Values adjusted during backpropagation." },
    { term: "XGBoost", definition: "An optimized gradient boosting library.", example: "Winning Kaggle competition solutions." },
    { term: "Zero-Shot Learning", definition: "Predicting unseen classes without training examples.", example: "Classifying new animal species from descriptions." }
];

const TermItem = ({ item }: { item: typeof aiTerms[0] }) => {
    const { toast } = useToast();
    const [activeAudio, setActiveAudio] = React.useState<HTMLAudioElement | null>(null);
    const [loadingStates, setLoadingStates] = React.useState({
        term: false,
        definition: false,
        translation: false,
    });
    const [translation, setTranslation] = React.useState<string | null>(null);

    const playAudio = (audio: HTMLAudioElement) => {
        if (activeAudio && activeAudio !== audio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
        }
        audio.play();
        setActiveAudio(audio);
    };

    const handleSpeak = async (text: string, voice: 'english-male' | 'arabic-female', type: 'term' | 'definition') => {
        if (loadingStates[type]) return;

        setLoadingStates(prev => ({ ...prev, [type]: true }));

        try {
            const result = await generateSpeech({ text, voice });
            const audio = new Audio(result.audioDataUri);
            playAudio(audio);
        } catch (error) {
            console.error("Speech generation failed:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to generate audio. Please try again.",
            });
        } finally {
            setLoadingStates(prev => ({ ...prev, [type]: false }));
        }
    };
    
    const handleTranslate = async () => {
        setLoadingStates(prev => ({...prev, translation: true}));
        try {
            const result = await translateToArabic({ text: item.term });
            setTranslation(result.translation);
        } catch (error) {
            console.error("Translation failed:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to translate word." });
        } finally {
            setLoadingStates(prev => ({...prev, translation: false}));
        }
    };


    return (
        <AccordionItem value={item.term}>
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                 <Popover onOpenChange={(open) => {
                    if(open && !translation) {
                        handleTranslate();
                    }
                }}>
                    <PopoverTrigger asChild>
                         <span 
                            className="cursor-pointer hover:text-primary transition-colors flex items-center gap-2"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleSpeak(item.term, 'english-male', 'term');
                            }}
                         >
                             {loadingStates.term ? 
                                <Loader2 className="h-4 w-4 animate-spin" /> : 
                                <Volume2 className="h-4 w-4" />
                             }
                            {item.term}
                        </span>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto bg-card text-card-foreground">
                        {loadingStates.translation ? <Loader2 className="h-5 w-5 animate-spin" /> : <p className="text-lg">{translation}</p>}
                    </PopoverContent>
                </Popover>

            </AccordionTrigger>
            <AccordionContent className="space-y-4 text-base px-2">
                <div className="flex items-start gap-4">
                    <p className="flex-grow text-muted-foreground">{item.definition}</p>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleSpeak(item.definition, 'arabic-female', 'definition')}
                        disabled={loadingStates.definition}
                    >
                        {loadingStates.definition ?
                            <Loader2 className="h-5 w-5 animate-spin" /> :
                            <Volume2 className="h-5 w-5" />
                        }
                        <span className="sr-only">Speak Definition in Arabic</span>
                    </Button>
                </div>
                <div>
                    <h4 className="font-semibold text-foreground mb-1">Example:</h4>
                    <p className="text-muted-foreground italic">"{item.example}"</p>
                </div>
            </AccordionContent>
        </AccordionItem>
    );
};

export default function LearnPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">AI Glossary</h1>
                <p className="text-muted-foreground">An A-Z dictionary of artificial intelligence terms.</p>
            </div>
            <Accordion type="single" collapsible className="w-full">
                {aiTerms.map((item, index) => (
                   <TermItem item={item} key={index} />
                ))}
            </Accordion>
        </div>
    );
}
