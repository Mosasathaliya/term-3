
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const glossaryData = [
    { "term": "Algorithm", "definition": "Step-by-step computational procedure", "example": "Decision trees for classification tasks" },
    { "term": "Artificial General Intelligence (AGI)", "definition": "Hypothetical AI matching human cognitive abilities", "example": "Sci-fi concepts like sentient robots" },
    { "term": "Autoencoder", "definition": "Neural network compressing data then reconstructing it", "example": "Image denoising, dimensionality reduction" },
    { "term": "Backpropagation", "definition": "Algorithm adjusting neural network weights via error calculation", "example": "Training deep learning models" },
    { "term": "Bagging", "definition": "Ensemble method combining multiple models (bootstrap aggregating)", "example": "Random Forests" },
    { "term": "Batch", "definition": "Subset of data processed simultaneously", "example": "Training CNNs with image batches" },
    { "term": "Bias (AI)", "definition": "Systematic error from flawed assumptions", "example": "Facial recognition failing on dark skin tones" },
    { "term": "Boosting", "definition": "Sequentially training weak learners to correct errors", "example": "AdaBoost, XGBoost" },
    { "term": "Chatbot", "definition": "AI simulating human conversation", "example": "Customer service bots" },
    { "term": "Cognitive Computing", "definition": "Systems mimicking human reasoning", "example": "IBM Watson" },
    { "term": "Computer Vision", "definition": "AI interpreting visual information", "example": "Self-driving cars detecting pedestrians" },
    { "term": "Convolutional Neural Network (CNN)", "definition": "Deep learning architecture for grid-like data", "example": "Image recognition" },
    { "term": "Cross-Validation", "definition": "Technique to evaluate model performance", "example": "K-Fold validation" },
    { "term": "Data Augmentation", "definition": "Artificially expanding datasets", "example": "Flipping/rotating images for training" },
    { "term": "Data Mining", "definition": "Discovering patterns in large datasets", "example": "Market basket analysis" },
    { "term": "Decision Boundary", "definition": "Surface separating different output classes", "example": "SVM classification" },
    { "term": "Decision Tree", "definition": "Tree-like model of decisions", "example": "Credit risk assessment" },
    { "term": "Deep Learning", "definition": "Neural networks with multiple hidden layers", "example": "AlphaGo's gameplay strategy" },
    { "term": "Diffusion Model", "definition": "Generative AI adding/removing noise to create data", "example": "Stable Diffusion image generation" },
    { "term": "Dropout", "definition": "Regularization technique disabling random neurons", "example": "Preventing overfitting in neural networks" },
    { "term": "Edge Computing", "definition": "Processing data near its source", "example": "Real-time analysis on IoT devices" },
    { "term": "Embedding", "definition": "Dense vector representation of discrete variables", "example": "Word2Vec word vectors" },
    { "term": "Ensemble Learning", "definition": "Combining multiple models for better predictions", "example": "Random Forest classifiers" },
    { "term": "Epoch", "definition": "Full pass through training data", "example": "Training iterations in gradient descent" },
    { "term": "Explainable AI (XAI)", "definition": "Making AI decisions interpretable to humans", "example": "LIME for model interpretability" },
    { "term": "Feature Engineering", "definition": "Creating new input variables from raw data", "example": "Extracting day-of-week from timestamps" },
    { "term": "Fine-Tuning", "definition": "Adapting pre-trained models to specific tasks", "example": "Customizing BERT for legal documents" },
    { "term": "Fuzzy Logic", "definition": "Computing with partial truths (0-1 values)", "example": "Washing machine water level control" },
    { "term": "Generative Adversarial Network (GAN)", "definition": "Two neural networks competing to generate data", "example": "Creating deepfake videos" },
    { "term": "Gradient Descent", "definition": "Optimization algorithm minimizing loss function", "example": "Training linear regression models" },
    { "term": "Hallucination (AI)", "definition": "Generating false information confidently", "example": "ChatGPT citing non-existent studies" },
    { "term": "Heuristic", "definition": "Problem-solving shortcut not guaranteed to be optimal", "example": "Chess evaluation functions" },
    { "term": "Hyperparameter", "definition": "Configurable parameter set before training", "example": "Learning rate, number of tree layers" },
    { "term": "Imbalanced Data", "definition": "Dataset where classes have unequal representation", "example": "Fraud detection (99% legitimate transactions)" },
    { "term": "K-Means Clustering", "definition": "Unsupervised algorithm grouping similar data points", "example": "Customer segmentation" },
    { "term": "K-Nearest Neighbors (KNN)", "definition": "Classification based on majority vote of nearest neighbors", "example": "Recommender systems" },
    { "term": "Latent Space", "definition": "Compressed representation of data features", "example": "StyleGAN's image manipulation space" },
    { "term": "Learning Rate", "definition": "Step size during weight updates in optimization", "example": "Configuring Adam optimizer" },
    { "term": "Long Short-Term Memory (LSTM)", "definition": "RNN architecture with memory cells", "example": "Time-series forecasting" },
    { "term": "Loss Function", "definition": "Metric quantifying model prediction error", "example": "Mean Squared Error for regression" },
    { "term": "Machine Learning (ML)", "definition": "Systems learning from data without explicit programming", "example": "Spam email detection" },
    { "term": "Model Drift", "definition": "Performance degradation due to changing data patterns", "example": "COVID-era retail demand forecasting failures" },
    { "term": "Monte Carlo Method", "definition": "Problem-solving using random sampling", "example": "Reinforcement learning value estimation" },
    { "term": "Multimodal AI", "definition": "Processing multiple input types (text, image, audio)", "example": "GPT-4V analyzing photos + text" },
    { "term": "Naive Bayes", "definition": "Probabilistic classifier assuming feature independence", "example": "Document categorization" },
    { "term": "Natural Language Generation (NLG)", "definition": "AI creating human-like text", "example": "Automated financial reports" },
    { "term": "Neural Architecture Search (NAS)", "definition": "Automating neural network design", "example": "EfficientNet development" },
    { "term": "Normalization", "definition": "Scaling features to standard range (e.g., 0-1)", "example": "Preparing data for neural networks" },
    { "term": "Optical Character Recognition (OCR)", "definition": "Converting images of text to machine-readable format", "example": "Digitizing printed documents" },
    { "term": "Overfitting", "definition": "Model memorizing training data instead of generalizing", "example": "High training accuracy, low test accuracy" },
    { "term": "Perceptron", "definition": "Simplest neural network unit", "example": "Binary classification" },
    { "term": "Precision", "definition": "Ratio of true positives to predicted positives", "example": "Medical diagnosis reliability" },
    { "term": "Prompt Engineering", "definition": "Crafting inputs to guide AI outputs", "example": "\"Explain like I'm 5\" for simplified answers" },
    { "term": "Quantum Machine Learning", "definition": "ML algorithms using quantum computing", "example": "Drug discovery simulations" },
    { "term": "Random Forest", "definition": "Ensemble of decision trees", "example": "Predicting disease outbreaks" },
    { "term": "Recommender System", "definition": "Algorithm suggesting relevant items", "example": "Netflix movie recommendations" },
    { "term": "Recurrent Neural Network (RNN)", "definition": "Neural network with temporal memory", "example": "Speech recognition" },
    { "term": "Regression", "definition": "Predicting continuous numerical values", "example": "House price estimation" },
    { "term": "Reinforcement Learning", "definition": "Learning through rewards/punishments", "example": "Training autonomous drones" },
    { "term": "Robotic Process Automation (RPA)", "definition": "Software automating repetitive digital tasks", "example": "Invoice data extraction" },
    { "term": "ROC Curve", "definition": "Graphical plot of classifier performance", "example": "Evaluating medical tests" },
    { "term": "Self-Supervised Learning", "definition": "Using unlabeled data to create supervision signals", "example": "BERT language modeling" },
    { "term": "Semantic Segmentation", "definition": "Pixel-level image classification", "example": "Autonomous vehicle scene understanding" },
    { "term": "Sentiment Analysis", "definition": "Determining emotional tone in text", "example": "Brand monitoring on social media" },
    { "term": "Siamese Network", "definition": "Neural network comparing input similarities", "example": "Face verification systems" },
    { "term": "Speech-to-Text (STT)", "definition": "Converting spoken words to written text", "example": "Voice assistants like Siri" },
    { "term": "Stable Diffusion", "definition": "Text-to-image generative model", "example": "Creating marketing visuals from prompts" },
    { "term": "Stochastic Gradient Descent (SGD)", "definition": "Gradient descent using random data subsets", "example": "Large-scale model training" },
    { "term": "Supervised Learning", "definition": "Training with labeled input-output pairs", "example": "Email spam classification" },
    { "term": "Support Vector Machine (SVM)", "definition": "Classifier finding optimal hyperplanes between classes", "example": "Handwritten digit recognition" },
    { "term": "Swarm Intelligence", "definition": "Collective behavior of decentralized systems", "example": "Ant colony optimization algorithms" },
    { "term": "Synthetic Data", "definition": "Artificially generated training data", "example": "Creating rare medical scenarios" },
    { "term": "Tensor", "definition": "Multi-dimensional data array", "example": "Input for PyTorch models" },
    { "term": "Text-to-Speech (TTS)", "definition": "Converting written text to spoken audio", "example": "Audiobook narration" },
    { "term": "Tokenization", "definition": "Splitting text into meaningful units", "example": "Breaking sentences into words/subwords" },
    { "term": "Top-k Sampling", "definition": "Decoding method limiting choices to k best options", "example": "Controlling GPT creativity" },
    { "term": "Transfer Learning", "definition": "Applying knowledge from one task to another", "example": "Using ImageNet models for medical imaging" },
    { "term": "Transformer", "definition": "Architecture using self-attention mechanisms", "example": "ChatGPT, BERT" },
    { "term": "Underfitting", "definition": "Model too simple to capture data patterns", "example": "Linear model for complex nonlinear data" },
    { "term": "Unsupervised Learning", "definition": "Finding patterns in unlabeled data", "example": "Customer clustering" },
    { "term": "Validation Set", "definition": "Data used to tune hyperparameters", "example": "Preventing overfitting during training" },
    { "term": "Vanishing Gradient", "definition": "Problem where gradients become too small for training", "example": "Early RNN limitations" },
    { "term": "Variational Autoencoder (VAE)", "definition": "Generative model learning latent distributions", "example": "Anomaly detection in manufacturing" },
    { "term": "Weight (AI)", "definition": "Parameter defining connection strength in neural networks", "example": "Values adjusted during backpropagation" },
    { "term": "XGBoost", "definition": "Optimized gradient boosting library", "example": "Winning Kaggle competition solutions" },
    { "term": "Zero-Shot Learning", "definition": "Predicting unseen classes without training examples", "example": "Classifying new animal species from descriptions" }
];


export default function LearnPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight mb-4">مسرد مصطلحات الذكاء الاصطناعي</h1>
        <Accordion type="single" collapsible className="w-full">
            {glossaryData.map((item) => (
                <AccordionItem value={item.term} key={item.term}>
                    <AccordionTrigger className="text-lg hover:no-underline">{item.term}</AccordionTrigger>
                    <AccordionContent className="space-y-2 pt-2 text-base">
                        <p className="text-muted-foreground">{item.definition}</p>
                        <p><strong className="text-foreground">Example:</strong> <span className="text-muted-foreground">{item.example}</span></p>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    </div>
  );
}
