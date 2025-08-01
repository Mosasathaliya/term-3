
"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type CardContent = {
  id: string | number;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  bgClass?: string;
};

type SlidingCardsProps = {
  cards: CardContent[];
  className?: string;
  onCardClick?: (index: number) => void;
};

const SlidingCards: React.FC<SlidingCardsProps> = ({
  cards,
  className = "",
  onCardClick,
}) => {
  const cardStackRef = useRef<HTMLDivElement>(null);
  const [cardRefs, setCardRefs] = useState<HTMLElement[]>([]);

  useEffect(() => {
    if (cardStackRef.current) {
        const elements = Array.from(cardStackRef.current.querySelectorAll<HTMLElement>(".card"));
        setCardRefs(elements);
    }
  }, [cards]);

  useEffect(() => {
    if (cardRefs.length === 0) return;

    let isInteracting = false;
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    
    const getActiveCard = () => cardRefs[0];

    const updatePositions = () => {
      cardRefs.forEach((card, i) => {
        if (!card) return;
        const offset = i;
        const zIndex = 100 - offset;
        const transform = `perspective(700px) translateZ(${-20 * offset}px) translateY(${8 * offset}px) translateX(0px) rotateZ(0deg) rotateY(0deg)`;
        const opacity = '1';

        card.style.zIndex = `${zIndex}`;
        card.style.transform = transform;
        card.style.opacity = opacity;
        card.style.transition = 'transform 300ms ease, opacity 300ms ease';
      });
    };
    
    const applySwipeStyles = (deltaX: number) => {
      const card = getActiveCard();
      if (!card) return;
      const rotate = deltaX * 0.15;
      const opacity = 1 - Math.min(Math.abs(deltaX) / 100, 1) * 0.5;
      card.style.transform = `perspective(700px) translateZ(-20px) translateY(8px) translateX(${deltaX}px) rotateZ(${rotate / 2}deg) rotateY(${rotate}deg)`;
      card.style.opacity = `${opacity}`;
    };

    const handlePointerDown = (e: PointerEvent) => {
        if ((e.target as HTMLElement)?.closest('button')) return;
        isInteracting = true;
        startX = e.clientX;
        startY = e.clientY;
        const card = getActiveCard();
        if (card) {
            card.style.transition = "none";
        }
    };

    const handlePointerMove = (e: PointerEvent) => {
        if (!isInteracting) return;
        currentX = e.clientX;
        const deltaX = currentX - startX;
        applySwipeStyles(deltaX);
    };

    const handlePointerUp = (e: PointerEvent) => {
        if (!isInteracting) return;
        isInteracting = false;

        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        const isClick = Math.abs(deltaX) < 5 && Math.abs(deltaY) < 5;
        const card = getActiveCard();
        
        if (card) {
             if (isClick && onCardClick) {
                const originalIndexStr = card.dataset.index;
                if (originalIndexStr) {
                     onCardClick(parseInt(originalIndexStr, 10));
                }
                applySwipeStyles(0); // Reset style on click
                return;
            }

            card.style.transition = `transform 300ms ease, opacity 300ms ease`;
            
            const threshold = 50;
            if (Math.abs(deltaX) > threshold) { // Swipe
                const direction = Math.sign(deltaX);
                card.style.transform = `perspective(700px) translateZ(0px) translateY(0px) translateX(${direction * 350}px) rotateY(${direction * 25}deg)`;
                card.style.opacity = '0';
                
                setTimeout(() => {
                    const newCards = [...cardRefs.slice(1), card];
                    setCardRefs(newCards);
                }, 300);

            } else { // Not a swipe, reset position
                applySwipeStyles(0);
            }
        }
    };

    const container = cardStackRef.current;
    if (container) {
        container.addEventListener("pointerdown", handlePointerDown);
        container.addEventListener("pointermove", handlePointerMove);
        container.addEventListener("pointerup", handlePointerUp);
        container.addEventListener("pointerleave", handlePointerUp); // End interaction if pointer leaves
    }
    
    updatePositions();
    
    return () => {
       if (container) {
            container.removeEventListener("pointerdown", handlePointerDown);
            container.removeEventListener("pointermove", handlePointerMove);
            container.removeEventListener("pointerup", handlePointerUp);
            container.removeEventListener("pointerleave", handlePointerUp);
       }
    }
  }, [cardRefs, onCardClick]);

  return (
    <div
      ref={cardStackRef}
      className={cn(
        "relative w-72 h-48 grid place-content-center touch-none select-none",
        className
      )}
      style={{ perspective: '800px' }}
    >
      {cards.map((cardContent, index) => (
        <div
          key={cardContent.id}
          data-id={cardContent.id}
          data-index={index}
          className={cn(
            "card absolute w-full h-full grid place-content-center rounded-2xl border border-border/50 shadow-lg cursor-grab active:cursor-grabbing text-center p-4",
            cardContent.bgClass || "bg-gradient-to-br from-primary via-primary/80 to-accent"
          )}
        >
            <h3 className="font-bold text-xl text-primary-foreground select-none pointer-events-none">{cardContent.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default SlidingCards;
