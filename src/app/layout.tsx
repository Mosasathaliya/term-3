import type { Metadata } from 'next';
import './globals.css';
import { BottomNavigation } from '@/components/bottom-navigation';
import { Toaster } from "@/components/ui/toaster";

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
          className="fixed top-0 left-0 -z-10 h-screen w-screen bg-gradient-to-br from-background via-teal-900/50 to-orange-900/50"
          style={{
            backgroundSize: '200% 200%',
            animation: 'animate-gradient 15s ease infinite',
          }}
        />
        <div className="relative flex min-h-screen flex-col">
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
