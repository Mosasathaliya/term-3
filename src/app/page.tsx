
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
    // Module 1
    {
        module: "1",
        title: "Advanced Grammar & Stylistic Precision",
        units: [
            {
                unit: "1.1",
                title: "Complex Syntax",
                lessons: [
                    {
                        code: "1.1.1",
                        topic: "Subjunctive Mood",
                        level: "C1",
                        duration: "90 mins",
                        objective: "Use subjunctive in formal demands",
                        warmUp: "Complete 'I insist that she ______ (be) present'",
                        presentation: "Rule + legal examples",
                        activity: "Rewrite HR policies using subjunctive",
                        tool: "Grammarly",
                        deliverable: "Formal email with 5 subjunctives",
                        robustExplanation: "The subjunctive mood is a verb form used to express things that are not certain, such as wishes, possibilities, or hypothetical situations. It's often found in clauses starting with 'if' or 'that' and is crucial for conveying a formal or speculative tone, distinguishing it from the indicative mood which states facts."
                    },
                    {
                        code: "1.1.2",
                        topic: "Inversion",
                        level: "C2",
                        duration: "90 mins",
                        objective: "Emphasize with negative adverbs",
                        warmUp: "Transform 'I rarely eat meat' → 'Rarely do I eat meat'",
                        presentation: "News headline analysis",
                        activity: "Create inverted headlines",
                        tool: "QuillBot",
                        deliverable: "Headline portfolio",
                        robustExplanation: "Inversion involves reversing the typical subject-verb order in a sentence, often for emphasis or to create a more formal or literary tone. It's commonly used after negative adverbs (e.g., 'Never have I seen...') or in conditional sentences without 'if' (e.g., 'Had I known...')."
                    },
                    {
                        code: "1.1.3",
                        topic: "Ellipsis",
                        level: "C1",
                        duration: "90 mins",
                        objective: "Omit redundant words",
                        warmUp: "Combine 'She likes coffee. He likes tea.'",
                        presentation: "Academic text examples",
                        activity: "Condense abstracts by 30%",
                        tool: "Hemingway App",
                        deliverable: "Concise summary",
                        robustExplanation: "Ellipsis is the intentional omission of words, phrases, or sentences from a text that are superfluous or able to be understood from contextual clues. It is a powerful tool for creating concise, impactful writing by avoiding repetition and focusing the reader's attention."
                    }
                ]
            },
            {
                unit: "1.2",
                title: "Nuanced Tenses",
                lessons: [
                    {
                        code: "1.2.1",
                        topic: "Future Perfect Continuous",
                        level: "C2",
                        duration: "90 mins",
                        objective: "Project ongoing future actions",
                        warmUp: "Personal milestone timeline creation",
                        presentation: "Tense formation rules",
                        activity: "Chart career projections",
                        tool: "COCA Corpus",
                        deliverable: "Future timeline infographic"
                    },
                ]
            }
        ]
    },
    // Module 2
    {
        module: "2",
        title: "Academic & Professional Writing",
        units: [
            {
                unit: "2.1",
                title: "Research Writing",
                lessons: [
                    {
                        code: "2.1.1",
                        topic: "Thesis Crafting",
                        level: "C1",
                        duration: "90 mins",
                        objective: "Formulate debatable claims",
                        warmUp: "Identify thesis in abstracts",
                        presentation: "Claim vs. fact distinction",
                        activity: "Draft 3 thesis options",
                        tool: "JSTOR",
                        deliverable: "Research question list"
                    },
                ]
            },
        ]
    },
    // Module 11
    {
        module: "11",
        title: "AI-Powered Writing Enhancement",
        units: [
            {
                unit: "11.1",
                title: "Academic Writing",
                lessons: [
                    {
                        code: "11.1.1",
                        topic: "AI-Assisted Research",
                        level: "C1",
                        duration: "90 mins",
                        objective: "Draft literature reviews with AI",
                        warmUp: "Critique GPT-generated abstract",
                        presentation: "Prompt engineering for academia",
                        activity: "Human-AI co-writing session",
                        tool: "ChatGPT + Zotero",
                        deliverable: "Annotated bibliography"
                    },
                ]
            }
        ]
    },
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
            default: return 'default';
        }
    };

    const availableUnits = React.useMemo(() => {
        if (filters.module === 'all') return [];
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
                            <Select value={filters.unit} onValueChange={(v) => handleFilterChange('unit', v)} disabled={filters.module === 'all'}>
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
                                <div key={unit.unit} className="space-y-4 ml-4">
                                     <h3 className="text-xl font-bold tracking-tight">القسم {unit.unit}: {unit.title}</h3>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    {unit.lessons.map(lesson => (
                                        <Card key={lesson.code} className="bg-card/50 backdrop-blur-sm">
                                            <CardHeader>
                                                <div className="flex justify-between items-center">
                                                    <CardTitle className="text-lg">{lesson.topic}</CardTitle>
                                                    <Badge variant={getLevelVariant(lesson.level)}>{lesson.level}</Badge>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="space-y-2 text-sm">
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
}
