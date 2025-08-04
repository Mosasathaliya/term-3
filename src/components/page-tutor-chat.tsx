
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Send, Bot, User, Sparkles } from "lucide-react";
import { getPageTutorResponse } from "@/ai/flows/page-tutor-flow";
import { cn } from "@/lib/utils";

type PageTutorChatProps = {
    pageContent: string;
};

// Aligned with the schema in page-tutor-flow.ts
type ChatMessage = {
    role: "user" | "assistant";
    content: { text: string }[];
};

export function PageTutorChat({ pageContent }: PageTutorChatProps) {
    const [messages, setMessages] = React.useState<ChatMessage[]>([]);
    const [input, setInput] = React.useState("");
    const [isThinking, setIsThinking] = React.useState(false);
    const scrollAreaRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        // Clear chat when page content changes
        setMessages([]);
        setInput("");
    }, [pageContent]);
    
    React.useEffect(() => {
        // Scroll to bottom when new messages are added
        if (scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('div');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isThinking) return;

        const userMessage: ChatMessage = { role: "user", content: [{ text: input }] };
        const currentHistory = [...messages, userMessage];
        setMessages(currentHistory);
        setInput("");
        setIsThinking(true);
        
        try {
            const result = await getPageTutorResponse({ 
                pageContent, 
                history: messages, // Send the history *before* the user's new message
                question: input 
            });
            const assistantMessage: ChatMessage = { role: "assistant", content: [{ text: result.responseText }] };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error("Page Tutor response error:", error);
            const errorMessage: ChatMessage = { role: 'assistant', content: [{ text: "Sorry, I encountered an error. Please try again." }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsThinking(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-background/50">
             <div className="p-4 border-b text-center">
                <h3 className="font-semibold text-lg flex items-center justify-center gap-2"><Sparkles className="text-accent" /> AI Page Tutor</h3>
                <p className="text-sm text-muted-foreground">Ask anything about this page.</p>
            </div>
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                     {messages.length === 0 && (
                        <div className="text-center text-muted-foreground py-8">
                            <Bot className="mx-auto h-12 w-12" />
                            <p className="mt-2">Ready to help you understand this page!</p>
                        </div>
                    )}
                    {messages.map((message, index) => (
                        <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? "justify-end" : "justify-start")}>
                           {message.role === 'assistant' && <div className="p-2 rounded-full bg-primary text-primary-foreground"><Bot size={20}/></div>}
                            <div className={cn("p-3 rounded-lg max-w-xs md:max-w-md", message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                <p className="whitespace-pre-wrap">{message.content[0].text}</p>
                            </div>
                             {message.role === 'user' && <div className="p-2 rounded-full bg-secondary text-secondary-foreground"><User size={20}/></div>}
                        </div>
                    ))}
                    {isThinking && (
                         <div className="flex items-start gap-3 justify-start">
                             <div className="p-2 rounded-full bg-primary text-primary-foreground"><Bot size={20}/></div>
                             <div className="p-3 rounded-lg bg-muted flex items-center">
                                 <Loader2 className="animate-spin h-5 w-5" />
                             </div>
                         </div>
                    )}
                </div>
            </ScrollArea>
            <form onSubmit={handleSendMessage} className="p-2 border-t flex items-center gap-2">
                <Textarea 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    placeholder="Ask a question..." 
                    disabled={isThinking}
                    className="flex-1 resize-none"
                    rows={2}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage(e);
                        }
                    }}
                />
                <Button type="submit" size="icon" disabled={isThinking || !input.trim()}>
                    <Send />
                </Button>
            </form>
        </div>
    );
}
