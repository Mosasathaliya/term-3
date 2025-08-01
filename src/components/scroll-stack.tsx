
"use client";
import React, { useEffect, useRef, useState } from "react";
import HellBackground from "./hell-background";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export interface ScrollStackCard {
  title: string;
  subtitle?: string;
  badge?: string;
  backgroundImage?: string;
  content?: React.ReactNode;
  color?: string;
  [key: `data-ai-hint`]: string;
}

interface ScrollStackProps {
  cards: ScrollStackCard[];
  backgroundColor?: string;
  cardHeight?: string;
  animationDuration?: string;
  className?: string;
  onCardChange?: (index: number) => void;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  cards,
  backgroundColor = "bg-transparent",
  cardHeight = "60vh",
  animationDuration = "0.5s",
  className = "",
  onCardChange
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const cardCount = cards.length;

  const cardStyle = {
    height: cardHeight,
    maxHeight: "500px",
    borderRadius: "20px",
    transition: `transform ${animationDuration} cubic-bezier(0.19, 1, 0.22, 1), opacity ${animationDuration} cubic-bezier(0.19, 1, 0.22, 1)`,
    willChange: "transform, opacity",
  };

  useEffect(() => {
    if (!isExpanded) {
      setActiveCardIndex(0);
    } else {
       // Trigger for the first card when expanded
       onCardChange?.(0);
    }
  }, [isExpanded, onCardChange]);
  
  useEffect(() => {
      if (isExpanded) {
          onCardChange?.(activeCardIndex);
      }
  }, [activeCardIndex, isExpanded, onCardChange]);

  const handleNext = () => {
    setActiveCardIndex((prev) => Math.min(prev + 1, cardCount - 1));
  };

  const handlePrev = () => {
    setActiveCardIndex((prev) => Math.max(prev - 1, 0));
  };

  const getCardTransform = (index: number) => {
    const isActive = index === activeCardIndex;
    const isPrevious = index < activeCardIndex;

    if (isPrevious) {
        return {
            transform: `translateY(-${(activeCardIndex - index) * 150}%) scale(0.8)`,
            opacity: 0,
            zIndex: 10 + index,
            pointerEvents: "none",
        };
    }

    const displayIndex = index - activeCardIndex;
    const scale = 1 - displayIndex * 0.05;
    const translateY = `${displayIndex * 30}px`;
    const opacity = displayIndex < 3 ? 1 : 0; 

    return {
      transform: `translateY(${translateY}) scale(${scale})`,
      opacity: opacity,
      zIndex: 10 + (cardCount - index),
      pointerEvents: isActive ? "auto" : "none",
    };
  };

  return (
    <div className="w-full h-full">
      <AnimatePresence>
        {!isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50, transition: { duration: 0.2 } }}
            onClick={() => setIsExpanded(true)}
            className="cursor-pointer w-full h-full"
          >
            <div className="relative w-full h-[200px] max-w-5xl mx-auto">
              {cards.slice(0, 3).map((card, index) => (
                <motion.div
                  key={index}
                  className="absolute w-full h-full rounded-2xl bg-card/50 backdrop-blur-sm shadow-2xl p-6 flex flex-col justify-end"
                  style={{
                    originX: 0.5,
                    originY: 1
                  }}
                  animate={{
                    y: index * 15,
                    scale: 1 - index * 0.05,
                    zIndex: 3 - index,
                  }}
                >
                   <HellBackground
                      className="absolute top-0 left-0 -z-10 h-full w-full"
                      color={card.color || "#a04000"}
                    />
                    <div className="absolute inset-0 z-0 bg-black/50" />
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold text-white">{card.title}</h3>
                    </div>
                </motion.div>
              ))}
               <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-primary-foreground">بطاقات الدراسة</h2>
                        <p className="text-muted-foreground">انقر للتوسيع</p>
                    </div>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isExpanded && (
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: {duration: 0.3} }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
         >
            <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 z-[9999] h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white"
            >
                <X className="h-6 w-6" />
                <span className="sr-only">Close</span>
            </Button>

             <div className="w-full h-full flex items-center justify-center">
                <div
                    className={cn(
                        "relative w-full max-w-5xl mx-auto flex-shrink-0",
                        className
                    )}
                    style={{ height: cardHeight }}
                >
                    {cards.map((card, index) => {
                        const cardTransform = getCardTransform(index);
                        return (
                            <motion.div
                                key={index}
                                className="absolute z-50 overflow-hidden shadow-xl"
                                style={{
                                    ...cardStyle,
                                    top: 0,
                                    left: "50%",
                                    width: "100%",
                                    maxWidth: "100%",
                                    originX: '50%',
                                    originY: '50%',
                                }}
                                initial={false}
                                animate={{
                                    transform: `translateX(-50%) ${cardTransform.transform}`,
                                    opacity: cardTransform.opacity,
                                    zIndex: cardTransform.zIndex,
                                    pointerEvents: cardTransform.pointerEvents as React.CSSProperties["pointerEvents"],
                                }}
                                data-ai-hint={card['data-ai-hint']}
                            >
                                <HellBackground
                                    className="absolute top-0 left-0 -z-10 h-full w-full"
                                    color={card.color || "#a04000"}
                                />
                                <div className="absolute inset-0 z-0 bg-black/50" />

                                {card.badge && (
                                    <div className="absolute top-4 right-4 z-20">
                                        <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white">
                                            <span className="text-sm font-medium">{card.badge}</span>
                                        </div>
                                    </div>
                                )}

                                <div className="relative z-10 p-5 sm:p-6 md:p-8 h-full flex items-center">
                                    {card.content ? (
                                    card.content
                                    ) : (
                                    <div className="max-w-lg">
                                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                                        {card.title}
                                        </h3>
                                        {card.subtitle && (
                                        <p className="text-lg text-white/80">
                                            {card.subtitle}
                                        </p>
                                        )}
                                    </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Navigation Buttons */}
             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[999] flex gap-4">
                <Button
                    variant="outline"
                    size="lg"
                    onClick={handlePrev}
                    disabled={activeCardIndex === 0}
                    className="rounded-full h-14 w-14 p-0 bg-white/20 border-white/30 text-white hover:bg-white/30 disabled:opacity-50"
                >
                    <ArrowLeft className="h-7 w-7" />
                    <span className="sr-only">Previous Card</span>
                </Button>
                 <Button
                    variant="outline"
                    size="lg"
                    onClick={handleNext}
                    disabled={activeCardIndex === cardCount - 1}
                    className="rounded-full h-14 w-14 p-0 bg-white/20 border-white/30 text-white hover:bg-white/30 disabled:opacity-50"
                >
                    <ArrowRight className="h-7 w-7" />
                    <span className="sr-only">Next Card</span>
                </Button>
            </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default ScrollStack;
