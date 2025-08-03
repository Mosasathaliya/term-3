
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Bot, Trophy, User, BookOpen, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { href: '/', label: 'تعلم', icon: BookOpen },
  { href: '/pdf-reader', label: 'قارئ PDF', icon: FileText },
  { href: '/ai', label: 'الذكاء الاصطناعي', icon: Bot },
  { href: '/scores', label: 'النتائج', icon: Trophy },
  { href: '/profile', label: 'الملف الشخصي', icon: User },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 rounded-md p-2 text-sm font-medium text-muted-foreground transition-all duration-300 ease-in-out hover:text-accent hover:scale-110',
                isActive && 'text-accent scale-125'
              )}
            >
              <item.icon className={cn("h-6 w-6 transition-transform duration-300", isActive ? "rotate-[-5deg] scale-110" : "")} />
              <span className="sr-only">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
