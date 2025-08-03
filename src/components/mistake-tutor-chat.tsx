
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Mic, Send, Bot, User, Volume2 } from "lucide-react";
import { getMistakeTutorResponse } from "@/ai/flows/mistake-tutor-flow";
import { cn } from "@/lib/utils";
import { Mistake } from "@/components/test-paper";

type MistakeTutorChatProps = {
    mistakes: Mistake[];
    language: "English" | "Arabic";
};

type Message = {
    role: "user" | "assistant";
    text: string;
    audioUri?: string;
    isLoading?: boolean;
};

const initialMessage = "Hello! I'm here to help you with your mistakes. Ask me anything about the errors you've made, and we can review them together.";

export function MistakeTutorChat({ mistakes, language }: MistakeTutorChatProps) {
    const [messages, setMessages] = React.useState<Message[]>([]);
    const [input, setInput] = React.useState("");
    const [isThinking, setIsThinking] = React.useState(false);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    // Effect to set the initial AI message
    React.useEffect(() => {
        const fetchInitialGreeting = async () => {
            setIsThinking(true);
            const initialResponse = await getMistakeTutorResponse({
                mistakes,
                history: [],
                question: `Your first message should be to greet the user in ${language} and briefly introduce yourself as their personal mistake tutor. Start with the equivalent of: "${initialMessage}"`,
                preferredLanguage: language
            });
            const newMessages = [
                {
                    role: 'assistant' as const,
                    text: initialResponse.responseText,
                    audioUri: initialResponse.audioUri,
                }
            ];
            setMessages(newMessages);
            setIsThinking(false);
            if (initialResponse.audioUri) {
                playAudio(initialResponse.audioUri);
            }
        };

        if (mistakes.length > 0) {
            fetchInitialGreeting();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mistakes, language]); // Depend on mistakes and language


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isThinking) return;

        const userMessage: Message = { role: "user", text: input };
        const newMessages: Message[] = [...messages, userMessage, { role: 'assistant', text: '', isLoading: true }];
        setMessages(newMessages);
        setInput("");
        setIsThinking(true);
        
        const history = messages.map(m => ({ role: m.role, text: m.text }));

        try {
            const result = await getMistakeTutorResponse({ mistakes, history, question: input, preferredLanguage: language });
            setMessages(prev => prev.map(m => m.isLoading ? { ...m, ...result, text: result.responseText, isLoading: false } : m));
            if (result.audioUri) {
                playAudio(result.audioUri);
            }
        } catch (error) {
            console.error("Mistake Tutor response error:", error);
            const errorMessage = { role: 'assistant' as const, text: "Sorry, I encountered an error. Please try again." };
            setMessages(prev => prev.map(m => m.isLoading ? errorMessage : m));
        } finally {
            setIsThinking(false);
        }
    };

    const playAudio = (src: string) => {
        if(audioRef.current) {
            audioRef.current.src = src;
            audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
        }
    }

    return (
        <div className="flex flex-col h-full bg-background/50">
            <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                    {messages.map((message, index) => (
                        <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? "justify-end" : "justify-start")}>
                           {message.role === 'assistant' && <div className="p-2 rounded-full bg-primary text-primary-foreground"><Bot size={20}/></div>}
                            <div className={cn("p-3 rounded-lg max-w-xs md:max-w-md", message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                {message.isLoading ? <Loader2 className="animate-spin" /> : <p>{message.text}</p>}
                                {message.role === 'assistant' && message.audioUri && !message.isLoading && (
                                    <Button size="icon" variant="ghost" className="mt-2 h-7 w-7" onClick={() => playAudio(message.audioUri!)}>
                                        <Volume2 size={16} />
                                    </Button>
                                )}
                            </div>
                             {message.role === 'user' && <div className="p-2 rounded-full bg-secondary text-secondary-foreground"><User size={20}/></div>}
                        </div>
                    ))}
                </div>
            </ScrollArea>
            <form onSubmit={handleSendMessage} className="p-4 border-t flex items-center gap-2">
                <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your mistakes..." disabled={isThinking} />
                <Button type="button" size="icon" variant="outline" disabled={isThinking}>
                    <Mic />
                </Button>
                <Button type="submit" size="icon" disabled={isThinking}>
                    {isThinking ? <Loader2 className="animate-spin" /> : <Send />}
                </Button>
            </form>
            <audio ref={audioRef} className="hidden" />
        </div>
    );
}
