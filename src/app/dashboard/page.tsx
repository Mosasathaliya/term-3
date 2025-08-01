
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gamepad2 } from "lucide-react";
import { CardGame } from "@/components/card-game";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">لوحة التحكم</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Gamepad2 className="h-8 w-8 text-accent" />
              <div>
                <CardTitle>لعبة البطاقات</CardTitle>
                <CardDescription>مراجعة المفردات الخاصة بك</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CardGame />
          </CardContent>
        </Card>
      </div>
      <p className="text-muted-foreground">Welcome to your dashboard.</p>
    </div>
  );
}
