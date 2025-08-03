
"use client";

import * as React from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, Target, Zap, Clock, Settings } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { generateCertificate } from "@/ai/flows/certificate-flow";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";


const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 273 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
];

const chartConfig = {
  desktop: {
    label: "التقدم",
    color: "hsl(var(--primary))",
  },
};

export default function ScoresPage() {
  const [certificateUrl, setCertificateUrl] = React.useState<string | null>(null);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const handleGenerateCertificate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateCertificate({ userName: 'Current User' });
      setCertificateUrl(result.certificateDataUri);
      setIsDialogOpen(true);
    } catch (error) {
      console.error("Certificate generation failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate the certificate. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
            <div className="w-full">
                <h1 className="text-3xl font-bold tracking-tight">النتائج</h1>
                <p className="text-muted-foreground">ملخص تحليلات وأداء التعلم الخاص بك.</p>
            </div>
            <div className="flex items-center gap-2">
                 <Button onClick={handleGenerateCertificate} disabled={isGenerating}>
                    <Award className="ml-2 h-4 w-4" />
                    {isGenerating ? 'جارٍ الإنشاء...' : 'إنشاء شهادة'}
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <Link href="/profile">
                        <Settings className="h-5 w-5" />
                        <span className="sr-only">Settings</span>
                    </Link>
                </Button>
            </div>
        </div>

        {/* User Profile & Stats */}
        <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center gap-4">
                 <Avatar className="h-16 w-16">
                    <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="man portrait"/>
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-2xl">المستخدم الحالي</CardTitle>
                    <CardDescription>عضو منذ يناير 2024</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:grid-cols-4">
                    <Card className="bg-transparent border-white/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">متوسط الدقة</CardTitle>
                            <Target className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">92.5%</div>
                            <p className="text-xs text-muted-foreground">+2.1% عن الشهر الماضي</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-transparent border-white/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">سرعة الإتقان</CardTitle>
                            <Zap className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">1.8x</div>
                            <p className="text-xs text-muted-foreground">أسرع من المتوسط</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-transparent border-white/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">الدورات المكتملة</CardTitle>
                            <Award className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12</div>
                            <p className="text-xs text-muted-foreground">+2 هذا الشهر</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-transparent border-white/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">وقت التعلم</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">78 ساعة</div>
                            <p className="text-xs text-muted-foreground">الإجمالي</p>
                        </CardContent>
                    </Card>
                </div>
            </CardContent>
        </Card>

        {/* Learning Analytics Graph */}
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>تحليلات التعلم</CardTitle>
            <CardDescription>التقدم الشهري على مدى الأشهر الستة الماضية</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>تهانينا!</DialogTitle>
            <DialogDescription>
              لقد حصلت على شهادتك بنجاح. قم بتنزيلها ومشاركتها.
            </DialogDescription>
          </DialogHeader>
          <div className="p-4 bg-muted rounded-lg">
            {certificateUrl && (
              <img
                src={certificateUrl}
                alt="Certificate"
                className="mx-auto rounded-md shadow-lg"
              />
            )}
          </div>
           <a
              href={certificateUrl ?? undefined}
              download="certificate.png"
              className="inline-block"
            >
              <Button>تحميل الشهادة</Button>
            </a>
        </DialogContent>
      </Dialog>
    </>
  );
}
