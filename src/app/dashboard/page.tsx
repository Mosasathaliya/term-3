
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gamepad2, Video } from "lucide-react";
import { CardGame } from "@/components/card-game";
import { VideoPlayer } from "@/components/video-player";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Gamepad2 className="h-8 w-8 text-accent" />
              <div>
                <CardTitle>لعبة البطاقات</CardTitle>
                <CardDescription>مراجعة المفردات الخاصة بك مع البطاقات التعليمية التفاعلية.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CardGame />
          </CardContent>
        </Card>
         <Card className="bg-card/50 backdrop-blur-sm md:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Video className="h-8 w-8 text-accent" />
              <div>
                <CardTitle>تعلم الفيديو</CardTitle>
                <CardDescription>شاهد الدروس وتتبع تقدمك.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <VideoPlayer />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
