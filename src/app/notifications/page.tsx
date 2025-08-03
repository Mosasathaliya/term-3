import { Bell, UserPlus, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const notifications = [
  {
    id: 1,
    icon: <UserPlus className="h-6 w-6 text-primary" />,
    title: "New team member added",
    description: "Alice Johnson has been added to Project Gemini.",
    time: "15 minutes ago",
  },
  {
    id: 2,
    icon: <Zap className="h-6 w-6 text-accent" />,
    title: "Project Milestone Reached",
    description: "Project Phoenix has reached the 'Deployment' phase.",
    time: "2 hours ago",
  },
  {
    id: 3,
    icon: <Bell className="h-6 w-6 text-secondary-foreground" />,
    title: "Subscription Renewal",
    description: "Your pro plan will renew in 3 days.",
    time: "1 day ago",
  },
   {
    id: 4,
    icon: <UserPlus className="h-6 w-6 text-primary" />,
    title: "New team member added",
    description: "Bob Williams has been added to Project Titan.",
    time: "2 days ago",
  },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <p className="text-muted-foreground">Your recent updates and alerts.</p>
      </div>
      <Separator />

      <Card>
        <CardContent className="p-0">
          <ul className="divide-y divide-border">
            {notifications.map((notification) => (
              <li key={notification.id} className="flex items-start space-x-4 p-4 rtl:space-x-reverse">
                <div className="flex-shrink-0 rounded-full bg-muted p-2">
                    {notification.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold">{notification.title}</h3>
                  <p className="text-sm text-muted-foreground">{notification.description}</p>
                </div>
                <time className="flex-shrink-0 text-xs text-muted-foreground">{notification.time}</time>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
