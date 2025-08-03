
import type { Metadata } from 'next';
import './globals.css';
import { BottomNavigation } from '@/components/bottom-navigation';
import { Toaster } from "@/components/ui/toaster";
import VantaBackground from '@/components/vanta-background';
import { ThemeProvider } from '@/context/theme-provider';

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
    <html lang="ar" dir="rtl" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background">
        <ThemeProvider>
          <VantaBackground />
          <div className="relative flex min-h-screen flex-col">
            <main className="flex-1 container py-8 pb-24 px-4 sm:px-8">
              {children}
            </main>
            <BottomNavigation />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
