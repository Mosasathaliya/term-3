
"use client";

import * as React from 'react';
import dynamic from 'next/dynamic';
import { Loader2, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';


const PdfViewer = dynamic(() => import('@/components/pdf-viewer'), {
    ssr: false,
    loading: () => (
        <div className="flex flex-col items-center justify-center h-full">
            <Loader2 className="h-12 w-12 animate-spin text-accent" />
            <p className="mt-4 text-muted-foreground">Loading Document Viewer...</p>
        </div>
    ),
});

export default function PdfReaderPage() {
    return (
        <div className="h-[calc(100vh-8rem)]">
             <PdfViewer />
        </div>
    );
}
