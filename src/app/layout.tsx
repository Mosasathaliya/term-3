import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { BottomNavigation } from '@/components/bottom-navigation';
import { Toaster } from "@/components/ui/toaster";
import { CrimsonCanvasIcon } from '@/components/crimson-canvas-icon';

export const metadata: Metadata = {
  title: 'Crimson Canvas',
  description: 'A modern application dashboard.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background">
        <div 
          className="fixed top-0 left-0 -z-10 h-screen w-screen animate-animate-bg bg-background"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 50%, hsl(var(--primary) / 0.2), transparent 30%), radial-gradient(circle at 85% 30%, hsl(var(--accent) / 0.25), transparent 30%)',
          }}
        />
        <div className="relative flex min-h-screen flex-col">
          <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-2">
                    <CrimsonCanvasIcon />
                    <span className="font-bold">Crimson Canvas</span>
                </div>
            </div>
          </header>
          <main className="flex-1 container py-8 pb-24 md:pb-8">
            {children}
          </main>
          <BottomNavigation />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
