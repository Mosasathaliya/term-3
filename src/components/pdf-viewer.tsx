
"use client";

import * as React from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Loader2, Bot, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PageTutorChat } from '@/components/page-tutor-chat';
import { Card, CardContent } from '@/components/ui/card';

// PDF.js worker setup
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PdfViewer() {
    const [numPages, setNumPages] = React.useState<number | null>(null);
    const [pageNumber, setPageNumber] = React.useState(1);
    const [pageText, setPageText] = React.useState("");
    const [isLoading, setIsLoading] = React.useState(true);
    const [isChatOpen, setIsChatOpen] = React.useState(false);
    const [pdfError, setPdfError] = React.useState<string | null>(null);
    const { toast } = useToast();

    const pdfUrl = '/pdfs/sample-book.pdf';

    React.useEffect(() => {
        // Check if the PDF file exists before trying to load it.
        fetch(pdfUrl, { method: 'HEAD' })
            .then(res => {
                if (!res.ok) {
                    throw new Error('PDF file not found.');
                }
                setIsLoading(false); // PDF exists, proceed to load with <Document>
            })
            .catch(() => {
                const errorMessage = `Failed to load PDF file. Please ensure the file exists at "public/pdfs/sample-book.pdf". This is a required file for this feature to work.`;
                setPdfError(errorMessage);
                setIsLoading(false);
            });
    }, [pdfUrl]);


    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages);
        setPageNumber(1);
        setPdfError(null);
    }

    function onDocumentLoadError(error: Error) {
        console.error("Failed to load PDF:", error.message);
        const errorMessage = `Failed to load PDF file. Please ensure the file exists at "public/pdfs/sample-book.pdf". This is a required file for this feature to work.`;
        setPdfError(errorMessage);
        toast({
            variant: "destructive",
            title: "Error Loading PDF",
            description: "Could not load the sample book. Check the file path.",
            duration: 10000,
        });
    }
    
    async function onPageLoadSuccess(page: any) {
        try {
            const textContent = await page.getTextContent();
            const text = textContent.items.map((item: any) => item.str).join(' ');
            setPageText(text);
        } catch (error) {
            console.error("Failed to extract text from page:", error);
            setPageText("Could not extract text from this page.");
        }
    }

    function changePage(offset: number) {
        setPageNumber(prevPageNumber => prevPageNumber + offset);
    }

    function previousPage() {
        if (pageNumber > 1) {
            changePage(-1);
        }
    }

    function nextPage() {
        if (numPages && pageNumber < numPages) {
            changePage(1);
        }
    }

    return (
        <div className="flex flex-col-reverse md:flex-row gap-4 h-full">
            <div className="flex-1 overflow-auto bg-muted/30 rounded-lg p-2 md:p-4">
                <div className="relative flex items-center justify-center min-h-[500px]">
                    {isLoading && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 z-10">
                            <Loader2 className="h-12 w-12 animate-spin text-accent" />
                            <p className="mt-4 text-muted-foreground">Loading Document...</p>
                        </div>
                    )}
                     {pdfError && !isLoading && (
                        <Card className="m-4 border-destructive">
                            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                                <AlertTriangle className="h-16 w-16 text-destructive mb-4" />
                                <h2 className="text-xl font-bold text-destructive">PDF Loading Error</h2>
                                <p className="text-muted-foreground mt-2 max-w-md">{pdfError}</p>
                            </CardContent>
                        </Card>
                    )}
                    {!pdfError && !isLoading && (
                         <Document
                            file={pdfUrl}
                            onLoadSuccess={onDocumentLoadSuccess}
                            onLoadError={onDocumentLoadError}
                            className="flex justify-center"
                        >
                            <Page 
                                pageNumber={pageNumber}
                                onLoadSuccess={onPageLoadSuccess}
                                renderAnnotationLayer={true} 
                                renderTextLayer={true}
                                loading={<Loader2 className="h-8 w-8 animate-spin text-accent"/>}
                            />
                        </Document>
                    )}
                </div>
            </div>

            {isChatOpen && (
                <div className="w-full md:w-96 flex flex-col h-full bg-card border rounded-lg">
                    <PageTutorChat pageContent={pageText} />
                </div>
            )}

            {/* Navigation and Chat Toggle Controls */}
            <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-2">
                 {!pdfError && !isLoading && (
                    <div className="bg-card p-2 rounded-full shadow-lg flex items-center gap-2">
                        <Button onClick={previousPage} disabled={pageNumber <= 1} size="icon">
                            <ChevronLeft className="h-6 w-6" />
                        </Button>
                        <span className="text-lg font-bold text-center w-20">
                            Page {pageNumber} of {numPages || '--'}
                        </span>
                        <Button onClick={nextPage} disabled={!numPages || pageNumber >= numPages} size="icon">
                            <ChevronRight className="h-6 w-6" />
                        </Button>
                    </div>
                 )}
                <Button onClick={() => setIsChatOpen(!isChatOpen)} className="rounded-full w-16 h-16 shadow-lg">
                    <Bot className="h-8 w-8" />
                    <span className="sr-only">Toggle AI Tutor</span>
                </Button>
            </div>
        </div>
    );
}

