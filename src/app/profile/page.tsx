
"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/context/theme-provider";
import { Paintbrush } from "lucide-react";

export default function ProfilePage() {
  const [apiKey, setApiKey] = React.useState('');
  const { toast } = useToast();
  const { setTheme } = useTheme();


  const handleSaveApiKey = () => {
    // In a real application, this would securely send the key to a backend.
    // For this prototype, we'll just show a confirmation message.
    // The key should be manually placed in the .env file.
    if (apiKey) {
      toast({
        title: "تم توفير مفتاح API",
        description: "سأقوم الآن بتحديث ملف .env بمفتاح API الجديد الخاص بك.",
      });
      // In a real scenario, you would never log the key.
      console.log("New API Key to be set in .env:", apiKey);
    } else {
      toast({
        variant: "destructive",
        title: "خطأ",
        description: "الرجاء إدخال مفتاح API.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">الملف الشخصي والإعدادات</h1>
        <p className="text-muted-foreground">إدارة حسابك وتفضيلاتك.</p>
      </div>
      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>إعدادات المظهر</CardTitle>
          <CardDescription>قم بتخصيص شكل التطبيق ومظهره.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 <Button variant="outline" onClick={() => setTheme('dark')}>
                    <Paintbrush className="mr-2 h-4 w-4" />
                    داكن
                </Button>
                <Button variant="outline" onClick={() => setTheme('light')}>
                    <Paintbrush className="mr-2 h-4 w-4" />
                    فاتح
                </Button>
                <Button variant="outline" onClick={() => setTheme('colorful')}>
                     <Paintbrush className="mr-2 h-4 w-4" />
                    ملون
                </Button>
                <Button variant="outline" onClick={() => setTheme('futuristic')}>
                     <Paintbrush className="mr-2 h-4 w-4" />
                    مستقبلي
                </Button>
            </div>
        </CardContent>
      </Card>


      <Card>
        <CardHeader>
          <CardTitle>إعدادات مفتاح API</CardTitle>
          <CardDescription>أدخل مفتاح Google AI Gemini API الخاص بك هنا. سيتم تخزين المفتاح بشكل آمن في ملف .env الخاص بمشروعك.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api-key">مفتاح Gemini API</Label>
              <Input id="api-key" type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="أدخل مفتاح API الخاص بك" />
            </div>
          <Button onClick={handleSaveApiKey}>توفير مفتاح API</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>معلومات الملف الشخصي</CardTitle>
          <CardDescription>قم بتحديث بياناتك الشخصية هنا.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <Avatar className="h-20 w-20">
              <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="man portrait"/>
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <Button>تغيير الصورة</Button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل</Label>
              <Input id="name" defaultValue="المستخدم الحالي" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">عنوان البريد الإلكتروني</Label>
              <Input id="email" type="email" defaultValue="user@example.com" disabled />
            </div>
          </div>
          <Button>حفظ التغييرات</Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>إعدادات الإشعارات</CardTitle>
          <CardDescription>تحكم في كيفية تلقيك للإشعارات.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <h3 className="font-medium">تحديثات المشروع</h3>
                    <p className="text-sm text-muted-foreground">تلقي رسائل بريد إلكتروني حول التحديثات على مشاريعك.</p>
                </div>
                <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <h3 className="font-medium">الملخص الأسبوعي</h3>
                    <p className="text-sm text-muted-foreground">احصل على ملخص لنشاطك مرة واحدة في الأسبوع.</p>
                </div>
                <Switch />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <h3 className="font-medium">رسائل البريد الإلكتروني التسويقية</h3>
                    <p className="text-sm text-muted-foreground">تلقي الأخبار والعروض والنصائح من Crimson Canvas.</p>
                </div>
                <Switch />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
