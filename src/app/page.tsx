import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, Activity, CreditCard } from "lucide-react";
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">+180.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground">+19% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">+201 since last hour</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
            <CardHeader>
                <CardTitle>Recent Projects</CardTitle>
                <CardDescription>An overview of the most recent projects.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Project</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Budget</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-medium">Project Phoenix</TableCell>
                            <TableCell><Badge variant="outline">Completed</Badge></TableCell>
                            <TableCell className="text-right">$10,000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">Project Gemini</TableCell>
                            <TableCell><Badge variant="secondary">In Progress</Badge></TableCell>
                            <TableCell className="text-right">$25,000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">Project Titan</TableCell>
                            <TableCell><Badge variant="destructive">Halted</Badge></TableCell>
                            <TableCell className="text-right">$5,000</TableCell>
                        </TableRow>
                         <TableRow>
                            <TableCell className="font-medium">Project Nebula</TableCell>
                            <TableCell><Badge variant="outline">Planning</Badge></TableCell>
                            <TableCell className="text-right">$15,000</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <Card className="lg:col-span-3">
             <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>Meet the team behind the projects.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <Image src="https://placehold.co/40x40.png" alt="User" width={40} height={40} className="rounded-full" data-ai-hint="woman portrait" />
                    <div>
                        <p className="font-semibold">Alice Johnson</p>
                        <p className="text-sm text-muted-foreground">Project Manager</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <Image src="https://placehold.co/40x40.png" alt="User" width={40} height={40} className="rounded-full" data-ai-hint="man portrait" />
                    <div>
                        <p className="font-semibold">Bob Williams</p>
                        <p className="text-sm text-muted-foreground">Lead Developer</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <Image src="https://placehold.co/40x40.png" alt="User" width={40} height={40} className="rounded-full" data-ai-hint="woman face" />
                    <div>
                        <p className="font-semibold">Charlie Brown</p>
                        <p className="text-sm text-muted-foreground">UI/UX Designer</p>
                    </div>
                 </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
