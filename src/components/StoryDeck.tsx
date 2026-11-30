import { useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STORY_CARDS } from '../data/doljabiData';
import { IllustrationFrame } from './IllustrationFrame';

interface StoryDeckProps {
  onCompleteStories?: () => void;
}

export function StoryDeck({ onCompleteStories }: StoryDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalCards = STORY_CARDS.length;
  const activeCard = STORY_CARDS[currentIndex];

  const goToIndex = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalCards || nextIdx === currentIndex) return;
    setDirection(nextIdx > currentIndex ? 1 : -1);
    setCurrentIndex(nextIdx);
  };

  const handleNext = () => {
    if (currentIndex < totalCards - 1) {
      goToIndex(currentIndex + 1);
    } else if (onCompleteStories) {
      onCompleteStories();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      goToIndex(currentIndex - 1);
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      if (currentIndex < totalCards - 1) {
        goToIndex(currentIndex + 1);
      }
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      if (currentIndex > 0) {
        goToIndex(currentIndex - 1);
      }
    }
  };

  return (
    <section id="stories" aria-labelledby="stories-heading" className="scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#D4584B] mb-1.5">
            Part 1 · 4 Swipeable Story Cards
          </p>
          <h2
            id="stories-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#2C211D]"
          >
            The Hidden Joseon-Era Origin
          </h2>
        </div>

        {/* Interactive chapter segmented control */}
        <div
          role="tablist"
          aria-label="Story card chapters"
          className="flex items-center gap-1 p-1 bg-[#F8EFE0] rounded-xl self-start sm:self-auto"
        >
          {STORY_CARDS.map((card, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => goToIndex(idx)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E86B5E] ${
                  isSelected
                    ? 'bg-[#FFFDF8] text-[#2C211D] shadow-xs'
                    : 'text-[#6C5850] hover:text-[#2C211D]'
                }`}
              >
                {card.chapter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Swipeable Deck Stage */}
      <div
        className="relative overflow-hidden rounded-3xl hanji-surface bojagi-frame"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') handleNext();
          if (e.key === 'ArrowLeft') handlePrev();
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.article
            key={activeCard.id}
            custom={direction}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-grab active:cursor-grabbing select-none"
          >
            {/* Illustration Column */}
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#F8EFE0] overflow-hidden">
              <IllustrationFrame
                src={activeCard.imageUrl}
                alt={activeCard.imageAlt}
                fallbackLabel={activeCard.fallbackLabel}
                className="lg:h-full pointer-events-none"
              />
            </div>

            {/* Editorial Story Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#6C5850]">
                  <span>
                    Card <span className="tabular-nums">{currentIndex + 1}</span> of{' '}
                    <span className="tabular-nums">{totalCards}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{activeCard.eraTag}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#2C211D]">
                  {activeCard.title}
                </h3>

                <p className="text-[15px] sm:text-base leading-relaxed text-[#473832]">
                  {activeCard.summary}
                </p>

                <div className="rounded-2xl bg-[#FEF5D4] p-4 sm:p-5">
                  <p className="text-sm leading-relaxed text-[#2C211D]">
                    {activeCard.hiddenOrigin}
                  </p>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="pt-4 border-t border-[#8A614E]/12 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#8A614E]/20 bg-[#FFFDF8] text-[#2C211D] text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F8EFE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86B5E]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <p className="hidden sm:block text-xs text-[#6C5850]">
                  Swipe card or tap arrows
                </p>

                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#E86B5E] hover:bg-[#D4584B] text-white text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C211D]"
                >
                  <span>
                    {currentIndex === totalCards - 1 ? 'Explore the Table' : 'Next Card'}
                  </span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
