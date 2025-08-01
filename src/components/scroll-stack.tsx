"use client";
import React, { useEffect, useRef, useState } from "react";
import HellBackground from "./hell-background";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button } from "./ui/button";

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
  sectionHeightMultiplier?: number;
  intersectionThreshold?: number;
  className?: string;
}

const defaultBackgrounds = [
  "https://images.pexels.com/photos/6985136/pexels-photo-6985136.jpeg",
  "https://images.pexels.com/photos/6985128/pexels-photo-6985128.jpeg",
  "https://images.pexels.com/photos/2847648/pexels-photo-2847648.jpeg",
];

const ScrollStack: React.FC<ScrollStackProps> = ({
  cards,
  backgroundColor = "bg-transparent",
  cardHeight = "60vh",
  animationDuration = "0.5s",
  sectionHeightMultiplier = 3,
  intersectionThreshold = 0.1,
  className = "",
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollableSectionRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ticking = useRef(false);
  const cardCount = Math.min(cards.length, 5);

  const cardStyle = {
    height: cardHeight,
    maxHeight: "500px",
    borderRadius: "20px",
    transition: `transform ${animationDuration} cubic-bezier(0.19, 1, 0.22, 1), opacity ${animationDuration} cubic-bezier(0.19, 1, 0.22, 1)`,
    willChange: "transform, opacity",
  };

  useEffect(() => {
    if (!isExpanded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: intersectionThreshold }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          if (!sectionRef.current || !cardsContainerRef.current) return;

          const sectionRect = sectionRef.current.getBoundingClientRect();
          const parentRect =
            scrollableSectionRef.current?.getBoundingClientRect();
          const viewportHeight = parentRect?.height ?? window.innerHeight;

          const sectionTop = sectionRect.top - (parentRect?.top ?? 0);
          const sectionHeight = sectionRef.current.offsetHeight;
          const scrollableDistance = sectionHeight - viewportHeight;

          let progress = 0;
          if (sectionTop <= 0 && Math.abs(sectionTop) <= scrollableDistance) {
            progress = Math.abs(sectionTop) / scrollableDistance;
          } else if (sectionTop <= 0) {
            progress = 1;
          }

          let newActiveIndex = 0;
          const progressPerCard = 1 / cardCount;
          for (let i = 0; i < cardCount; i++) {
            if (progress >= progressPerCard * (i + 1)) {
              newActiveIndex = i + 1;
            }
          }

          setActiveCardIndex(Math.min(newActiveIndex, cardCount - 1));
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    const scrollElement = scrollableSectionRef.current;
    scrollElement?.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      scrollElement?.removeEventListener("scroll", handleScroll);
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [isExpanded, cardCount, sectionHeightMultiplier, intersectionThreshold]);

  const getCardTransform = (index: number) => {
    const isVisible = isIntersecting && activeCardIndex >= index;
    const scale = 0.9 + index * 0.05;
    let translateY = "100px";

    if (isVisible) {
      translateY = `${90 - index * 30}px`;
    }

    return {
      transform: `translateY(${translateY}) scale(${scale})`,
      opacity: isVisible ? (index === 0 ? 0.9 : 1) : 0,
      zIndex: 10 + index * 10,
      pointerEvents: isVisible ? "auto" : "none",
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
                      color={card.color || "#8B0000"}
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

      {isExpanded && (
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.1 } }}
            className="w-full h-full"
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
            <section
                ref={scrollableSectionRef}
                className="relative h-full w-full lg:w-[100%] overflow-y-scroll 
                scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-300"
            >
                <div
                ref={sectionRef}
                className={`relative ${className}`}
                style={{ height: `${sectionHeightMultiplier * 85}vh` }}
                >
                <div
                    className={`sticky top-0 w-full h-screen flex items-center 
                    justify-center overflow-hidden ${backgroundColor}`}
                >
                    <div className="container px-6 lg:px-8 mx-auto h-full flex flex-col justify-center">
                    <div
                        ref={cardsContainerRef}
                        className="relative w-full max-w-5xl mx-auto flex-shrink-0"
                        style={{ height: cardHeight }}
                    >
                        {cards.slice(0, 5).map((card, index) => {
                        const cardTransform = getCardTransform(index);
                        const backgroundImage =
                            card.backgroundImage ||
                            defaultBackgrounds[index % defaultBackgrounds.length];

                        return (
                            <div
                            key={index}
                            className={`absolute z-50 overflow-hidden shadow-xl 
                                transition-all duration-300`}
                            style={{
                                ...cardStyle,
                                top: 0,
                                left: "50%",
                                transform: `translateX(-50%) ${cardTransform.transform}`,
                                width: "100%",
                                maxWidth: "100%",
                                opacity: cardTransform.opacity,
                                zIndex: cardTransform.zIndex,
                                pointerEvents:
                                cardTransform.pointerEvents as React.CSSProperties["pointerEvents"],
                            }}
                            data-ai-hint={card['data-ai-hint']}
                            >
                            <HellBackground
                                className="absolute top-0 left-0 -z-10 h-full w-full"
                                color={card.color || "#8B0000"}
                            />
                            <div className="absolute inset-0 z-0 bg-black/50" />


                            {card.badge && (
                                <div className="absolute top-4 right-4 z-20">
                                <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white">
                                    <span className="text-sm font-medium">
                                    {card.badge}
                                    </span>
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
                            </div>
                        );
                        })}
                    </div>
                     <div className="absolute inset-x-0 bottom-16 z-[999] flex justify-between px-8 text-white/50 pointer-events-none">
                        <ArrowLeft className="h-8 w-8 animate-pulse" />
                        <ArrowRight className="h-8 w-8 animate-pulse" />
                    </div>
                    </div>
                </div>
                </div>
            </section>
        </motion.div>
      )}
    </div>
  );
};

export default ScrollStack;
