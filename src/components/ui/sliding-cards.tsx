
"use client";

import React, { useEffect, useRef } from "react";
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
  cardSize?: string;
  centerIcon?: React.ReactNode;
  visibleRange?: number;
  onCardClick?: (index: number) => void;
};

const SlidingCards: React.FC<SlidingCardsProps> = ({
  cards,
  className = "",
  cardSize = "w-24 h-24",
  onCardClick,
}) => {
  const cardStackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const cardStack = cardStackRef.current;
    if (!cardStack) return;
    cardsRef.current = Array.from(cardStack.querySelectorAll(".card"));

    let isSwiping = false;
    let startX = 0;
    let currentX = 0;
    let animationFrameId: number | null = null;

    const getDuration = () => 300;

    const getActiveCard = () => cardsRef.current[0];

    const updatePositions = () => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const offset = i;
        card.style.zIndex = `${100 - offset}`;
        card.style.transform = `perspective(700px) translateZ(${-12 * offset}px) translateY(${7 * offset}px) translateX(0px) rotateY(0deg)`;
        card.style.opacity = `1`;
        card.style.transition = 'transform 300ms ease, opacity 300ms ease';
      });
    };

    const applySwipeStyles = (deltaX: number) => {
      const card = getActiveCard();
      if (!card) return;
      const rotate = deltaX * 0.2;
      const opacity = 1 - Math.min(Math.abs(deltaX) / 100, 1) * 0.75;
      card.style.transform = `perspective(700px) translateZ(0px) translateY(0px) translateX(${deltaX}px) rotateY(${rotate}deg)`;
      card.style.opacity = `${opacity}`;
    };

    const handleStart = (e: PointerEvent) => {
        if ((e.target as HTMLElement)?.closest('button')) return;
        if (isSwiping) return;
        isSwiping = true;
        startX = currentX = e.clientX;
        const card = getActiveCard();
        if (card) {
            card.style.transition = "none";
        }
    };

    const handleMove = (e: PointerEvent) => {
        if (!isSwiping) return;
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(() => {
            currentX = e.clientX;
            const deltaX = currentX - startX;
            applySwipeStyles(deltaX);
        });
    };

    const handleEnd = () => {
        if (!isSwiping) return;
        isSwiping = false;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }

        const deltaX = currentX - startX;
        const threshold = 50;
        const duration = getDuration();
        const card = getActiveCard();

        if (card) {
            card.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
            
            if (Math.abs(deltaX) > threshold) { // Swipe
                const direction = Math.sign(deltaX);
                card.style.transform = `perspective(700px) translateZ(0px) translateY(0px) translateX(${direction * 300}px) rotateY(${direction * 20}deg)`;
                
                setTimeout(() => {
                    const newCards = [...cardsRef.current.slice(1), card];
                    cardsRef.current = newCards;
                    updatePositions();
                }, duration);

            } else { // Click
                applySwipeStyles(0);
                if (onCardClick) {
                    const originalIndexStr = card.dataset.index;
                    if (originalIndexStr) {
                         onCardClick(parseInt(originalIndexStr, 10));
                    }
                }
            }
        }
        startX = currentX = 0;
    };

    cardStack.addEventListener("pointerdown", handleStart);
    cardStack.addEventListener("pointermove", handleMove);
    cardStack.addEventListener("pointerup", handleEnd);
    cardStack.addEventListener("pointerleave", handleEnd);

    updatePositions();
    
    return () => {
        if (cardStack) {
            cardStack.removeEventListener("pointerdown", handleStart);
            cardStack.removeEventListener("pointermove",handleMove);
            cardStack.removeEventListener("pointerup", handleEnd);
            cardStack.removeEventListener("pointerleave", handleEnd);
        }
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
    }
  }, [cards, onCardClick]);

  return (
    <section
      ref={cardStackRef}
      className={cn(
        "relative w-64 h-[22rem] grid place-content-center touch-none select-none",
        className
      )}
    >
      {cards.map((cardContent, index) => (
        <article
          key={cardContent.id}
          data-id={cardContent.id}
          data-index={index}
          className={cn(
            "card absolute inset-4 grid place-content-center rounded-xl border border-border shadow-md cursor-grab transition-transform ease-in-out text-center p-4",
            cardContent.bgClass || "bg-gradient-to-br from-primary to-accent"
          )}
        >
            <h3 className="font-bold text-lg text-white">{cardContent.title}</h3>
        </article>
      ))}
    </section>
  );
};

export default SlidingCards;

    