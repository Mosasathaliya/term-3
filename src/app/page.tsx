
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckSquare, Download, ExternalLink, FileText, GanttChartSquare, Link as LinkIcon, PencilRuler, Video } from "lucide-react";

const lessons = {
  "Module 1": {
    title: "الوحدة 1: القواعد المتقدمة والدقة الأسلوبية",
    units: {
      "Unit 1.1": {
        title: "الوحدة 1.1: بناء الجملة المعقدة",
        lessons: [
          {
            code: "1.1.1",
            topic: "Subjunctive Mood",
            objective: "Use subjunctive in formal demands",
            warmUp: "Complete \"I insist that she ______ (be) present\"",
            presentation: "Rule + legal examples",
            activity: "Rewrite HR policies using subjunctive",
            tool: "Grammarly",
            deliverable: "Formal email with 5 subjunctives",
            robustExplanation: "The subjunctive mood is a verb form used to express things that are not certain, such as wishes, possibilities, or hypothetical situations. It's often found in clauses starting with 'if' or 'that' and is crucial for conveying a formal or speculative tone, distinguishing it from the indicative mood which states facts."
          },
          {
            code: "1.1.2",
            topic: "Inversion",
            objective: "Emphasize with negative adverbs",
            warmUp: "Transform \"I rarely eat meat\" → \"Rarely do I eat meat\"",
            presentation: "News headline analysis",
            activity: "Create inverted headlines",
            tool: "QuillBot",
            deliverable: "Headline portfolio",
            robustExplanation: "Inversion is a literary technique where the normal order of words is reversed, typically by placing an adverb or auxiliary verb before the subject. It is used to create emphasis, add a formal or literary tone, or create a more dramatic effect. For example, instead of 'I have never seen such a beautiful sight,' one might say, 'Never have I seen such a beautiful sight.'"
          },
          {
            code: "1.1.3",
            topic: "Ellipsis",
            objective: "Omit redundant words",
            warmUp: "Combine \"She likes coffee. He likes tea.\"",
            presentation: "Academic text examples",
            activity: "Condense abstracts by 30%",
            tool: "Hemingway App",
            deliverable: "Concise summary",
            robustExplanation: "Ellipsis is the intentional omission of words from a sentence that are understood from the context. It is a powerful stylistic device used to avoid repetition and create more concise, elegant, and impactful prose. For example, instead of saying 'I went to the store, and she went to the store too,' you can use ellipsis to say 'I went to the store, and she did too.'"
          },
        ],
      },
    },
  },
  "Module 2": {
    title: "الوحدة 2: الكتابة الأكاديمية والمهنية",
    units: {
      "Unit 2.1": {
        title: "الوحدة 2.1: كتابة البحث",
        lessons: [
          {
            code: "2.1.1",
            topic: "Thesis Crafting",
            objective: "Formulate debatable claims",
            warmUp: "Identify thesis in abstracts",
            presentation: "Claim vs. fact distinction",
            activity: "Draft 3 thesis options",
            tool: "JSTOR",
            deliverable: "Research question list",
          },
          {
            code: "2.1.2",
            topic: "Source Synthesis",
            objective: "Integrate multiple sources",
            warmUp: "Color-code source agreements",
            presentation: "Matrix method demo",
            activity: "Synthesis paragraph writing",
            tool: "Mendeley",
            deliverable: "Synthesis table",
          },
        ],
      },
    },
  },
  "Module 11": {
    title: "الوحدة 11: تحسين الكتابة بواسطة الذكاء الاصطناعي",
    units: {
      "Unit 11.1": {
        title: "الوحدة 11.1: الكتابة الأكاديمية",
        lessons: [
          {
            code: "11.1.1",
            topic: "AI-Assisted Research",
            objective: "Draft literature reviews with AI",
            warmUp: "Critique GPT-generated abstract",
            presentation: "Prompt engineering for academia",
            activity: "Human-AI co-writing session",
            tool: "ChatGPT + Zotero",
            deliverable: "Annotated bibliography",
          },
        ],
      },
    },
  },
  "Module 14": {
    title: "الوحدة 14: التواصل الأخلاقي في الذكاء الاصطناعي",
    units: {
      "Unit 14.1": {
        title: "الوحدة 14.1: التخفيف من التحيز",
        lessons: [
          {
            code: "14.1.1",
            topic: "Algorithmic Auditing",
            objective: "Detect bias in AI outputs",
            warmUp: "Spot gender bias in hiring tool results",
            presentation: "IBM Fairness 360 dashboard",
            activity: "Calculate disparate impact ratio",
            tool: "IBM AIF360",
            deliverable: "Bias audit report",
          },
        ],
      },
    },
  },
  "Module 15": {
      title: "الوحدة 15: ريادة الأعمال في محتوى الذكاء الاصطناعي",
      units: {
          "Unit 15.3": {
              title: "الوحدة 15.3: إنشاء المحتوى",
              lessons: [
                   {
                      code: "15.3.1",
                      topic: "Viral Scriptwriting",
                      objective: "Craft algorithm-optimized hooks",
                      warmUp: "Analyze top #AIethics TikTok hooks",
                      presentation: "PAS framework training",
                      activity: "A/B test hook variations",
                      tool: "TubeBuddy",
                      deliverable: "3 video scripts",
                  }
              ]
          }
      }
  }
};

const LessonCard = ({ lesson }: { lesson: any }) => (
    <Card className="bg-card/50 backdrop-blur-sm border-border/20 flex flex-col h-full">
        <CardHeader>
            <CardTitle className="text-lg">الدرس {lesson.code}: {lesson.topic}</CardTitle>
            <CardDescription>الهدف: {lesson.objective}</CardDescription>
        </CardHeader>
        <CardContent className="text-sm space-y-2 flex-grow">
            {lesson.robustExplanation && <p className="text-foreground/90 bg-primary/10 p-3 rounded-md border border-primary/20"><strong className="text-accent block mb-1">شرح مفصل:</strong> {lesson.robustExplanation}</p>}
            <p><strong className="text-accent">الإحماء:</strong> {lesson.warmUp}</p>
            <p><strong className="text-accent">العرض:</strong> {lesson.presentation}</p>
            <p><strong className="text-accent">النشاط:</strong> {lesson.activity}</p>
            <p><strong className="text-accent">الأداة:</strong> {lesson.tool}</p>
            <p><strong className="text-accent">الناتج:</strong> {lesson.deliverable}</p>
        </CardContent>
    </Card>
)

export default function LearnPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">منهج التعلم</h1>
        <p className="text-muted-foreground">
          تفصيل كامل للدروس والوحدات لتخطيط المناهج الدراسية.
        </p>
      </div>

      <Accordion type="multiple" className="w-full space-y-4">
        {Object.values(lessons).map((module, mIndex) => (
          <AccordionItem value={`module-${mIndex}`} key={mIndex} className="border rounded-lg bg-card/30 backdrop-blur-sm">
            <AccordionTrigger className="text-xl font-bold p-4">
              {module.title}
            </AccordionTrigger>
            <AccordionContent className="p-4 pt-0">
              <Accordion type="multiple" className="w-full space-y-2 pl-4">
                {Object.values(module.units).map((unit, uIndex) => (
                  <AccordionItem value={`unit-${mIndex}-${uIndex}`} key={uIndex} className="border-none">
                    <AccordionTrigger className="font-semibold">{unit.title}</AccordionTrigger>
                    <AccordionContent className="pt-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {unit.lessons.map((lesson, lIndex) => (
                           <LessonCard lesson={lesson} key={lIndex} />
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
              <CardTitle>قالب خطة الدرس</CardTitle>
              <CardDescription>هيكل عالمي لجميع الدروس</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
              <p><strong className="text-accent">المستوى:</strong> [CEFR]</p>
              <p><strong className="text-accent">المدة:</strong> 90 دقيقة</p>
              <p><strong className="text-accent">الهدف:</strong> [نتيجة قابلة للقياس]</p>
              <div className="pl-4 mt-2 space-y-1">
                <p><strong className="text-accent">الإحماء (15 دقيقة):</strong> مهمة تنشيطية مع تهيئة عصبية</p>
                <p><strong className="text-accent">العرض (20 دقيقة):</strong> شرح القاعدة + أمثلة</p>
                <p><strong className="text-accent">الممارسة الموجهة (25 دقيقة):</strong> نشاط تدعيمي</p>
                <p><strong className="text-accent">الإنتاج (20 دقيقة):</strong> مهمة تطبيقية في العالم الحقيقي</p>
                <p><strong className="text-accent">التقييم (10 دقائق):</strong> تذكرة خروج/فحص الأداء</p>
              </div>
          </CardContent>
      </Card>
      
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
            <CardTitle>تنزيل التنسيقات الجاهزة للاستخدام</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <Button variant="outline" asChild>
                <a href="https://docs.google.com/document/d/1ABC123xyz/edit?usp=sharing" target="_blank">
                    <LinkIcon className="ml-2" /> قالب Google Docs
                </a>
            </Button>
            <Button variant="outline" asChild>
                <a href="https://drive.google.com/file/d/1XYZ789abc/view?usp=sharing" target="_blank">
                    <Download className="ml-2" /> PDF لجميع الدروس
                </a>
            </Button>
            <Button variant="outline" asChild>
                <a href="https://curriculum-designer.ai/?user=amy-edu" target="_blank">
                    <ExternalLink className="ml-2" /> لوحة معلومات تفاعلية
                </a>
            </Button>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
            <CardTitle>قائمة التحقق من التنفيذ</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
            <div className="flex items-center gap-2"><CheckSquare className="text-accent"/><span>اختر الوحدة الأولى للتنفيذ</span></div>
            <div className="flex items-center gap-2"><FileText className="text-accent"/><span>اطبع قوالب الدروس</span></div>
            <div className="flex items-center gap-2"><PencilRuler className="text-accent"/><span>اختبر الأدوات التقنية (Grammarly/IBM Fairness 360)</span></div>
            <div className="flex items-center gap-2"><GanttChartSquare className="text-accent"/><span>جدولة تدريب المعلمين: <Button variant="link" asChild><a href="https://calendly.com/ai-english-training" target="_blank">احجز موعدًا</a></Button></span></div>
            <div className="flex items-center gap-2"><Video className="text-accent"/><span>إجراء التقييم الأساسي</span></div>
        </CardContent>
      </Card>
    </div>
  );
}
