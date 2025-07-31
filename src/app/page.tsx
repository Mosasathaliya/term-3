import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, Activity, CreditCard } from "lucide-react";
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold tracking-tight">لوحة القيادة</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الإيرادات</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">+20.1% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الاشتراكات</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">+180.1% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المبيعات</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground">+19% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">نشط الآن</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">+201 منذ الساعة الماضية</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
            <CardHeader>
                <CardTitle>المشاريع الأخيرة</CardTitle>
                <CardDescription>نظرة عامة على أحدث المشاريع.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>المشروع</TableHead>
                            <TableHead>الحالة</TableHead>
                            <TableHead className="text-right">الميزانية</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-medium">مشروع فينيكس</TableCell>
                            <TableCell><Badge variant="outline">مكتمل</Badge></TableCell>
                            <TableCell className="text-right">$10,000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">مشروع جيميني</TableCell>
                            <TableCell><Badge variant="secondary">قيد التنفيذ</Badge></TableCell>
                            <TableCell className="text-right">$25,000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">مشروع تايتان</TableCell>
                            <TableCell><Badge variant="destructive">متوقف</Badge></TableCell>
                            <TableCell className="text-right">$5,000</TableCell>
                        </TableRow>
                         <TableRow>
                            <TableCell className="font-medium">مشروع نيبولا</TableCell>
                            <TableCell><Badge variant="outline">تخطيط</Badge></TableCell>
                            <TableCell className="text-right">$15,000</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <Card className="lg:col-span-3">
             <CardHeader>
                <CardTitle>أعضاء الفريق</CardTitle>
                <CardDescription>تعرف على الفريق الذي يقف وراء المشاريع.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <Image src="https://placehold.co/40x40.png" alt="User" width={40} height={40} className="rounded-full" data-ai-hint="woman portrait" />
                    <div>
                        <p className="font-semibold">أليس جونسون</p>
                        <p className="text-sm text-muted-foreground">مديرة المشروع</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <Image src="https://placehold.co/40x40.png" alt="User" width={40} height={40} className="rounded-full" data-ai-hint="man portrait" />
                    <div>
                        <p className="font-semibold">بوب ويليامز</p>
                        <p className="text-sm text-muted-foreground">مطور رئيسي</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <Image src="https://placehold.co/40x40.png" alt="User" width={40} height={40} className="rounded-full" data-ai-hint="woman face" />
                    <div>
                        <p className="font-semibold">تشارلي براون</p>
                        <p className="text-sm text-muted-foreground">مصمم واجهة المستخدم/تجربة المستخدم</p>
                    </div>
                 </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
