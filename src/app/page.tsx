
"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, ChevronDown, ChevronUp, Search, SlidersHorizontal, Trash2 } from "lucide-react";

// The complete curriculum data from the original HTML file.
const curriculumData = [
    {
        "module": "1",
        "title": "Advanced Grammar & Stylistic Precision",
        "units": [
            {
                "unit": "1.1",
                "title": "Complex Syntax",
                "lessons": [
                    {
                        "code": "1.1.1",
                        "topic": "Subjunctive Mood",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Use subjunctive in formal demands",
                        "warmUp": "Complete 'I insist that she ______ (be) present'",
                        "presentation": "Rule + legal examples",
                        "activity": "Rewrite HR policies using subjunctive",
                        "tool": "Grammarly",
                        "deliverable": "Formal email with 5 subjunctives",
                        "robustExplanation": "The subjunctive mood is a verb form used to express things that are not certain, such as wishes, possibilities, or hypothetical situations. It's often found in clauses starting with 'if' or 'that' and is crucial for conveying a formal or speculative tone, distinguishing it from the indicative mood which states facts."
                    },
                    {
                        "code": "1.1.2",
                        "topic": "Inversion",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Emphasize with negative adverbs",
                        "warmUp": "Transform 'I rarely eat meat' → 'Rarely do I eat meat'",
                        "presentation": "News headline analysis",
                        "activity": "Create inverted headlines",
                        "tool": "QuillBot",
                        "deliverable": "Headline portfolio",
                        "robustExplanation": "Inversion involves reversing the typical subject-verb order in a sentence, often for emphasis or to create a more formal or literary tone. It's commonly used after negative adverbs (e.g., 'Never have I seen...') or in conditional sentences without 'if' (e.g., 'Had I known...')."
                    },
                    {
                        "code": "1.1.3",
                        "topic": "Ellipsis",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Omit redundant words",
                        "warmUp": "Combine 'She likes coffee. He likes tea.'",
                        "presentation": "Academic text examples",
                        "activity": "Condense abstracts by 30%",
                        "tool": "Hemingway App",
                        "deliverable": "Concise summary",
                        "robustExplanation": "Ellipsis is the intentional omission of words, phrases, or sentences from a text that are superfluous or able to be understood from contextual clues. It is a powerful tool for creating concise, impactful writing by avoiding repetition and focusing the reader's attention."
                    }
                ]
            },
            {
                "unit": "1.2",
                "title": "Nuanced Tenses",
                "lessons": [
                    {
                        "code": "1.2.1",
                        "topic": "Future Perfect Continuous",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Project ongoing future actions",
                        "warmUp": "Personal milestone timeline creation",
                        "presentation": "Tense formation rules",
                        "activity": "Chart career projections",
                        "tool": "COCA Corpus",
                        "deliverable": "Future timeline infographic"
                    },
                    {
                        "code": "1.2.2",
                        "topic": "Past Modals",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Speculate about past events",
                        "warmUp": "Mystery scenario solving",
                        "presentation": "Modal verb distinctions",
                        "activity": "Write detective narratives",
                        "tool": "ChatGPT",
                        "deliverable": "300-word mystery story"
                    },
                    {
                        "code": "1.2.3",
                        "topic": "Narrative Tenses",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Create stylistic tense shifts",
                        "warmUp": "News to literature conversion",
                        "presentation": "Flashback techniques",
                        "activity": "Rewrite events as fiction",
                        "tool": "ProWritingAid",
                        "deliverable": "Genre-shifted narrative"
                    }
                ]
            },
            {
                "unit": "1.3",
                "title": "Advanced Punctuation",
                "lessons": [
                    {
                        "code": "1.3.1",
                        "topic": "Semicolons vs. Em-Dashes",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Master advanced punctuation",
                        "warmUp": "Identify punctuation errors",
                        "presentation": "Usage rules and examples",
                        "activity": "Edit academic abstracts",
                        "tool": "Google Docs",
                        "deliverable": "Corrected journal excerpt"
                    },
                    {
                        "code": "1.3.2",
                        "topic": "Brackets for Asides",
                        "level": "B2",
                        "duration": "90 mins",
                        "objective": "Insert non-essential information",
                        "warmUp": "Add qualifying details",
                        "presentation": "Bracket usage guidelines",
                        "activity": "Annotate research papers",
                        "tool": "Zotero",
                        "deliverable": "Annotated bibliography"
                    },
                    {
                        "code": "1.3.3",
                        "topic": "Avoiding Comma Splices",
                        "level": "B2",
                        "duration": "90 mins",
                        "objective": "Fix fused sentences",
                        "warmUp": "Error identification exercise",
                        "presentation": "Correction techniques",
                        "activity": "Peer review editing session",
                        "tool": "Whiteboard",
                        "deliverable": "Error-free paragraph"
                    }
                ]
            }
        ]
    },
    {
        "module": "2",
        "title": "Academic & Professional Writing",
        "units": [
            {
                "unit": "2.1",
                "title": "Research Writing",
                "lessons": [
                    {
                        "code": "2.1.1",
                        "topic": "Thesis Crafting",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Formulate debatable claims",
                        "warmUp": "Identify thesis in abstracts",
                        "presentation": "Claim vs. fact distinction",
                        "activity": "Draft 3 thesis options",
                        "tool": "JSTOR",
                        "deliverable": "Research question list"
                    },
                    {
                        "code": "2.1.2",
                        "topic": "Source Synthesis",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Integrate multiple sources",
                        "warmUp": "Color-code source agreements",
                        "presentation": "Matrix method demo",
                        "activity": "Synthesis paragraph writing",
                        "tool": "Mendeley",
                        "deliverable": "Synthesis table"
                    },
                    {
                        "code": "2.1.3",
                        "topic": "APA/MLA Formatting",
                        "level": "B2",
                        "duration": "90 mins",
                        "objective": "Master citation systems",
                        "warmUp": "Fix citation errors",
                        "presentation": "Style guide overview",
                        "activity": "Create reference lists",
                        "tool": "Citation Machine",
                        "deliverable": "Formatted bibliography"
                    }
                ]
            },
            {
                "unit": "2.2",
                "title": "Business Communication",
                "lessons": [
                    {
                        "code": "2.2.1",
                        "topic": "Executive Summaries",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Condense complex reports",
                        "warmUp": "Analyze 1-slide summaries",
                        "presentation": "Structure guidelines",
                        "activity": "Create investor slides",
                        "tool": "Canva",
                        "deliverable": "Executive summary slide"
                    },
                    {
                        "code": "2.2.2",
                        "topic": "Persuasive Proposals",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Craft compelling business cases",
                        "warmUp": "Role-play pitch scenarios",
                        "presentation": "Proposal frameworks",
                        "activity": "Write funding proposals",
                        "tool": "PitchVantage",
                        "deliverable": "2-page business proposal"
                    },
                    {
                        "code": "2.2.3",
                        "topic": "Cross-Cultural Emails",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Navigate global communication",
                        "warmUp": "Rewrite blunt requests",
                        "presentation": "Cultural sensitivity training",
                        "activity": "Draft diplomatic emails",
                        "tool": "CrystalKnows",
                        "deliverable": "Culturally appropriate email"
                    }
                ]
            },
            {
                "unit": "2.3",
                "title": "Creative Writing",
                "lessons": [
                    {
                        "code": "2.3.1",
                        "topic": "Flash Fiction",
                        "level": "B2",
                        "duration": "90 mins",
                        "objective": "Write concise narratives",
                        "warmUp": "Study 300-word stories",
                        "presentation": "Twist ending techniques",
                        "activity": "Compose microfiction",
                        "tool": "Sudowrite",
                        "deliverable": "Flash fiction piece"
                    },
                    {
                        "code": "2.3.2",
                        "topic": "Poetic Meter",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Master verse structures",
                        "warmUp": "Convert news to poetry",
                        "presentation": "Meter and rhyme patterns",
                        "activity": "Write sonnets and haikus",
                        "tool": "RhymeZone",
                        "deliverable": "Poetry collection"
                    },
                    {
                        "code": "2.3.3",
                        "topic": "Stylistic Analysis",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Mimic canonical voices",
                        "warmUp": "Parody famous authors",
                        "presentation": "Style emulation techniques",
                        "activity": "Rewrite fairy tales",
                        "tool": "AI Dungeon",
                        "deliverable": "Parody text"
                    }
                ]
            }
        ]
    },
    {
        "module": "11",
        "title": "AI-Powered Writing Enhancement",
        "units": [
            {
                "unit": "11.1",
                "title": "Academic Writing",
                "lessons": [
                    {
                        "code": "11.1.1",
                        "topic": "AI-Assisted Research",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Draft literature reviews with AI",
                        "warmUp": "Critique GPT-generated abstract",
                        "presentation": "Prompt engineering for academia",
                        "activity": "Human-AI co-writing session",
                        "tool": "ChatGPT + Zotero",
                        "deliverable": "Annotated bibliography"
                    },
                    {
                        "code": "11.1.2",
                        "topic": "Citation Synthesis",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Integrate sources efficiently",
                        "warmUp": "Compare human vs. AI citations",
                        "presentation": "Source evaluation criteria",
                        "activity": "Build literature synthesis",
                        "tool": "Consensus.app",
                        "deliverable": "Synthesis matrix"
                    },
                    {
                        "code": "11.1.3",
                        "topic": "Plagiarism Prevention",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Maintain academic integrity",
                        "warmUp": "Identify plagiarism red flags",
                        "presentation": "Proper paraphrasing techniques",
                        "activity": "Rewrite AI outputs",
                        "tool": "Originality.ai",
                        "deliverable": "Plagiarism-free research section"
                    }
                ]
            },
            {
                "unit": "11.2",
                "title": "Creative Writing",
                "lessons": [
                    {
                        "code": "11.2.1",
                        "topic": "AI Story Generation",
                        "level": "B2",
                        "duration": "90 mins",
                        "objective": "Co-create narratives with AI",
                        "warmUp": "Evaluate AI story starters",
                        "presentation": "Collaborative writing workflow",
                        "activity": "Develop plot with Sudowrite",
                        "tool": "Sudowrite",
                        "deliverable": "Co-written story outline"
                    },
                    {
                        "code": "11.2.2",
                        "topic": "Voice Consistency",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Maintain human authorship",
                        "warmUp": "Identify AI writing patterns",
                        "presentation": "Voice preservation strategies",
                        "activity": "Human editing session",
                        "tool": "Hemingway App",
                        "deliverable": "Polished co-written story"
                    },
                    {
                        "code": "11.2.3",
                        "topic": "Genre Adaptation",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Shift between creative forms",
                        "warmUp": "Convert prose to poetry",
                        "presentation": "Genre-specific techniques",
                        "activity": "Multi-format storytelling",
                        "tool": "Jasper",
                        "deliverable": "Cross-genre creative piece"
                    }
                ]
            },
            {
                "unit": "11.3",
                "title": "Business Writing",
                "lessons": [
                    {
                        "code": "11.3.1",
                        "topic": "Copy Optimization",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Create persuasive marketing copy",
                        "warmUp": "A/B test email variations",
                        "presentation": "Conversion-focused writing",
                        "activity": "Write sales copy",
                        "tool": "Jasper",
                        "deliverable": "A/B tested campaign"
                    },
                    {
                        "code": "11.3.2",
                        "topic": "Report Automation",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Generate business reports",
                        "warmUp": "Analyze automated reports",
                        "presentation": "Data storytelling techniques",
                        "activity": "Create executive summaries",
                        "tool": "ChatGPT",
                        "deliverable": "Automated report template"
                    },
                    {
                        "code": "11.3.3",
                        "topic": "Cross-Cultural Adaptation",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Localize business communications",
                        "warmUp": "Compare cultural communication styles",
                        "presentation": "Localization best practices",
                        "activity": "Adapt content for markets",
                        "tool": "Lokalise",
                        "deliverable": "Localized business document"
                    }
                ]
            }
        ]
    },
    {
        "module": "14",
        "title": "Ethical AI Communication",
        "units": [
            {
                "unit": "14.1",
                "title": "Bias Mitigation",
                "lessons": [
                    {
                        "code": "14.1.1",
                        "topic": "Algorithmic Auditing",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Detect bias in AI outputs",
                        "warmUp": "Spot gender bias in hiring tool results",
                        "presentation": "IBM Fairness 360 dashboard",
                        "activity": "Calculate disparate impact ratio",
                        "tool": "IBM AIF360",
                        "deliverable": "Bias audit report"
                    },
                    {
                        "code": "14.1.2",
                        "topic": "Stereotype Detection",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Identify harmful stereotypes",
                        "warmUp": "Analyze chatbot responses",
                        "presentation": "Bias identification frameworks",
                        "activity": "Content bias screening",
                        "tool": "Hugging Face Bias Scouts",
                        "deliverable": "Stereotype detection log"
                    },
                    {
                        "code": "14.1.3",
                        "topic": "Impact Framing",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Communicate bias implications",
                        "warmUp": "Rewrite biased statements",
                        "presentation": "Responsible disclosure techniques",
                        "activity": "Draft impact assessments",
                        "tool": "ChatGPT",
                        "deliverable": "Bias communication guide"
                    }
                ]
            },
            {
                "unit": "14.2",
                "title": "Transparency & Explainability",
                "lessons": [
                    {
                        "code": "14.2.1",
                        "topic": "XAI Communication",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Explain AI decisions clearly",
                        "warmUp": "Interpret SHAP explanations",
                        "presentation": "Plain language translation",
                        "activity": "Create explanation guides",
                        "tool": "SHAP Library",
                        "deliverable": "Explainable AI document"
                    },
                    {
                        "code": "14.2.2",
                        "topic": "Uncertainty Expression",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Communicate confidence levels",
                        "warmUp": "Analyze probability statements",
                        "presentation": "Uncertainty communication",
                        "activity": "Write risk assessments",
                        "tool": "What-If Tool",
                        "deliverable": "Uncertainty communication template"
                    },
                    {
                        "code": "14.2.3",
                        "topic": "Ethical Disclaimers",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Include responsible disclosures",
                        "warmUp": "Review AI product disclaimers",
                        "presentation": "Transparency best practices",
                        "activity": "Draft ethical statements",
                        "tool": "Model Cards Toolkit",
                        "deliverable": "Ethics disclosure document"
                    }
                ]
            },
            {
                "unit": "14.3",
                "title": "AI Diplomacy & Policy",
                "lessons": [
                    {
                        "code": "14.3.1",
                        "topic": "Diplomatic Negotiation",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Advocate for AI governance",
                        "warmUp": "Role-play policy discussions",
                        "presentation": "Negotiation frameworks",
                        "activity": "Draft policy proposals",
                        "tool": "UNESCO AI Policy Simulator",
                        "deliverable": "Policy recommendation"
                    },
                    {
                        "code": "14.3.2",
                        "topic": "Treaty Drafting",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Create binding agreements",
                        "warmUp": "Analyze existing AI treaties",
                        "presentation": "Legal drafting principles",
                        "activity": "Write resolution clauses",
                        "tool": "Consensus.app",
                        "deliverable": "Draft treaty section"
                    },
                    {
                        "code": "14.3.3",
                        "topic": "Cross-Cultural Advocacy",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Promote global AI ethics",
                        "warmUp": "Compare cultural perspectives",
                        "presentation": "Universal principles",
                        "activity": "Design advocacy campaigns",
                        "tool": "Crisis Simulator GPT",
                        "deliverable": "Global advocacy strategy"
                    }
                ]
            }
        ]
    },
    {
        "module": "15",
        "title": "AI Content Entrepreneurship",
        "units": [
            {
                "unit": "15.1",
                "title": "Venture Pitching",
                "lessons": [
                    {
                        "code": "15.1.1",
                        "topic": "Investor Persuasion",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Craft compelling pitches",
                        "warmUp": "Analyze successful pitches",
                        "presentation": "Pitch deck structure",
                        "activity": "Create value propositions",
                        "tool": "Tome.app",
                        "deliverable": "Pitch deck outline"
                    },
                    {
                        "code": "15.1.2",
                        "topic": "Metric Storytelling",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Present data effectively",
                        "warmUp": "Convert metrics to narratives",
                        "presentation": "Financial storytelling",
                        "activity": "Build financial models",
                        "tool": "PredictLeads",
                        "deliverable": "Financial projection slide"
                    },
                    {
                        "code": "15.1.3",
                        "topic": "Q&A Preparation",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Handle investor questions",
                        "warmUp": "Practice common objections",
                        "presentation": "Response frameworks",
                        "activity": "Mock Q&A sessions",
                        "tool": "ChatGPT",
                        "deliverable": "Q&A preparation guide"
                    }
                ]
            },
            {
                "unit": "15.2",
                "title": "UX Writing",
                "lessons": [
                    {
                        "code": "15.2.1",
                        "topic": "Microcopy Optimization",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Write effective UI text",
                        "warmUp": "Analyze app microcopy",
                        "presentation": "UX writing principles",
                        "activity": "Optimize button text",
                        "tool": "Figma + ChatGPT plugin",
                        "deliverable": "UX copy style guide"
                    },
                    {
                        "code": "15.2.2",
                        "topic": "Cultural Adaptation",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Localize user interfaces",
                        "warmUp": "Compare localized apps",
                        "presentation": "Cultural adaptation frameworks",
                        "activity": "Adapt UI for markets",
                        "tool": "Lokalise",
                        "deliverable": "Localized UI screens"
                    },
                    {
                        "code": "15.2.3",
                        "topic": "SEO Content Hierarchy",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Structure content for search",
                        "warmUp": "Analyze SEO-optimized pages",
                        "presentation": "Content hierarchy principles",
                        "activity": "Create keyword strategies",
                        "tool": "MarketMuse",
                        "deliverable": "SEO content plan"
                    }
                ]
            },
            {
                "unit": "15.3",
                "title": "Social Media Strategy",
                "lessons": [
                    {
                        "code": "15.3.1",
                        "topic": "Viral Scriptwriting",
                        "level": "C1",
                        "duration": "90 mins",
                        "objective": "Craft algorithm-optimized hooks",
                        "warmUp": "Analyze top #AIethics TikTok hooks",
                        "presentation": "PAS framework training",
                        "activity": "A/B test hook variations",
                        "tool": "TubeBuddy",
                        "deliverable": "3 video scripts"
                    },
                    {
                        "code": "15.3.2",
                        "topic": "Thumbnail Psychology",
                        "level": "B2",
                        "duration": "90 mins",
                        "objective": "Design engaging visuals",
                        "warmUp": "A/B test thumbnail designs",
                        "presentation": "Visual psychology principles",
                        "activity": "Create thumbnail variations",
                        "tool": "Canva",
                        "deliverable": "Thumbnail design portfolio"
                    },
                    {
                        "code": "15.3.3",
                        "topic": "Analytics Parsing",
                        "level": "C2",
                        "duration": "90 mins",
                        "objective": "Optimize content performance",
                        "warmUp": "Analyze YouTube analytics",
                        "presentation": "Key metrics interpretation",
                        "activity": "Create growth strategies",
                        "tool": "Google Analytics",
                        "deliverable": "Content optimization report"
                    }
                ]
            }
        ]
    }
];


type Lesson = {
  code: string;
  topic: string;
  level: string;
  duration: string;
  objective: string;
  warmUp: string;
  presentation: string;
  activity: string;
  tool: string;
  deliverable: string;
  robustExplanation?: string;
};

type Unit = {
  unit: string;
  title: string;
  lessons: Lesson[];
};

type Module = {
  module: string;
  title: string;
  units: Unit[];
};

export default function LearnPage() {
    const [searchTerm, setSearchTerm] = React.useState("");
    const [filters, setFilters] = React.useState({
        module: "all",
        unit: "all",
        difficulty: "all",
    });
    const [filteredData, setFilteredData] = React.useState<Module[]>(curriculumData);
    const [isFilterVisible, setIsFilterVisible] = React.useState(true);

    const handleFilterChange = (filterName: string, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value, ...(filterName === "module" && { unit: "all" }) }));
    };

    const applyFilters = React.useCallback(() => {
        let data = curriculumData;

        // Module filter
        if (filters.module !== "all") {
            data = data.filter(m => m.module === filters.module);
        }

        // Unit filter
        if (filters.unit !== "all") {
            data = data.map(m => ({
                ...m,
                units: m.units.filter(u => u.unit === filters.unit)
            })).filter(m => m.units.length > 0);
        }

        // Difficulty and Search term filter
        const term = searchTerm.toLowerCase();
        data = data.map(module => ({
            ...module,
            units: module.units.map(unit => ({
                ...unit,
                lessons: unit.lessons.filter(lesson =>
                    (filters.difficulty === "all" || lesson.level === filters.difficulty) &&
                    (term === "" || lesson.topic.toLowerCase().includes(term) || lesson.objective.toLowerCase().includes(term))
                )
            })).filter(unit => unit.lessons.length > 0)
        })).filter(module => module.units.length > 0);

        setFilteredData(data);
    }, [filters, searchTerm]);


    React.useEffect(() => {
        applyFilters();
    }, [applyFilters]);

    const getLevelVariant = (level: string) => {
        switch (level) {
            case 'C1': return 'secondary';
            case 'C2': return 'destructive';
            case 'B2': return 'default';
            default: return 'outline';
        }
    };

    const availableUnits = React.useMemo(() => {
        if (filters.module === 'all') {
            // When 'all' modules are selected, collect all unique units across all modules
            const allUnits: {unit: string, title: string}[] = [];
            const seenUnits = new Set<string>();
            curriculumData.forEach(m => {
                m.units.forEach(u => {
                    if (!seenUnits.has(u.unit)) {
                        allUnits.push(u);
                        seenUnits.add(u.unit);
                    }
                });
            });
            return allUnits;
        }
        const selectedModule = curriculumData.find(m => m.module === filters.module);
        return selectedModule ? selectedModule.units : [];
    }, [filters.module]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">منهج اللغة الإنجليزية المتقدم</h1>
                <p className="text-muted-foreground">
                    انهيار شامل للدروس لتعليم اللغة الإنجليزية المتقدم مع تكامل الذكاء الاصطناعي.
                </p>
            </div>

            {/* Filter and Search Controls */}
            <Card className="bg-card/50 backdrop-blur-sm p-4">
                 <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="relative w-full sm:w-auto flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="بحث في الدروس..."
                            className="w-full pl-10"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                     <Button variant="ghost" onClick={() => setIsFilterVisible(!isFilterVisible)}>
                        <SlidersHorizontal className="h-5 w-5 mr-2"/>
                        {isFilterVisible ? 'إخفاء الفلاتر' : 'إظهار الفلاتر'}
                        {isFilterVisible ? <ChevronUp className="h-4 w-4 ml-2"/> : <ChevronDown className="h-4 w-4 ml-2"/>}
                    </Button>
                </div>

                {isFilterVisible && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
                        <div className="space-y-2">
                             <label className="text-sm font-medium">الوحدة</label>
                             <Select value={filters.module} onValueChange={(v) => handleFilterChange('module', v)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All Modules" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">كل الوحدات</SelectItem>
                                    {curriculumData.map(m => (
                                        <SelectItem key={m.module} value={m.module}>
                                            الوحدة {m.module}: {m.title}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                             <label className="text-sm font-medium">القسم</label>
                            <Select value={filters.unit} onValueChange={(v) => handleFilterChange('unit', v)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All Units" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">كل الأقسام</SelectItem>
                                    {availableUnits.map(u => (
                                        <SelectItem key={u.unit} value={u.unit}>
                                            القسم {u.unit}: {u.title}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                             <label className="text-sm font-medium">الصعوبة</label>
                            <Select value={filters.difficulty} onValueChange={(v) => handleFilterChange('difficulty', v)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All Levels" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">كل المستويات</SelectItem>
                                    <SelectItem value="B2">B2 (فوق المتوسط)</SelectItem>
                                    <SelectItem value="C1">C1 (متقدم)</SelectItem>
                                    <SelectItem value="C2">C2 (إتقان)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                             <Button variant="secondary" className="w-full" onClick={() => { setFilters({ module: "all", unit: "all", difficulty: "all" }); setSearchTerm(""); }}>
                                <Trash2 className="mr-2 h-4 w-4"/>
                                مسح الفلاتر
                            </Button>
                        </div>
                    </div>
                )}
            </Card>

            {/* Curriculum Content */}
            {filteredData.length > 0 ? (
                <div className="space-y-8">
                    {filteredData.map(module => (
                        <div key={module.module} className="space-y-6">
                            <h2 className="text-2xl font-bold tracking-tight text-accent border-b pb-2">الوحدة {module.module}: {module.title}</h2>
                            {module.units.map(unit => (
                                <div key={unit.unit} className="space-y-4 ml-4 md:ml-6">
                                     <h3 className="text-xl font-bold tracking-tight">القسم {unit.unit}: {unit.title}</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {unit.lessons.map(lesson => (
                                        <Card key={lesson.code} className="bg-card/50 backdrop-blur-sm">
                                            <CardHeader>
                                                <div className="flex justify-between items-start">
                                                    <CardTitle className="text-lg">{lesson.topic}</CardTitle>
                                                    <Badge variant={getLevelVariant(lesson.level)}>{lesson.level}</Badge>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="space-y-2 text-sm md:text-base">
                                                 {lesson.robustExplanation && <p><strong className="text-accent">شرح مفصل:</strong> {lesson.robustExplanation}</p>}
                                                <p><strong className="text-accent">الهدف:</strong> {lesson.objective}</p>
                                                <p><strong className="text-accent">الإحماء:</strong> {lesson.warmUp}</p>
                                                <p><strong className="text-accent">العرض:</strong> {lesson.presentation}</p>
                                                <p><strong className="text-accent">النشاط:</strong> {lesson.activity}</p>
                                                <p><strong className="text-accent">الأداة:</strong> {lesson.tool}</p>
                                                <p><strong className="text-accent">الناتج:</strong> {lesson.deliverable}</p>
                                            </CardContent>
                                        </Card>
                                    ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            ) : (
                <Card className="text-center py-20 bg-card/50 backdrop-blur-sm">
                    <CardContent>
                        <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-medium">لم يتم العثور على دروس</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            جرّب تعديل البحث أو معايير التصفية الخاصة بك.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );

    