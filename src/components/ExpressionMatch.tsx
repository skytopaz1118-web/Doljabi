import { useState } from 'react';
import { CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';
import { EXPRESSION_MATCHES } from '../data/doljabiData';

// Deliberately ordered differently from EXPRESSION_MATCHES so users truly match them
const MEANING_CARDS = [
  EXPRESSION_MATCHES[1], // take it with a grain of salt
  EXPRESSION_MATCHES[2], // wish someone well
  EXPRESSION_MATCHES[0], // milestone
];

export function ExpressionMatch() {
  const [selectedExpressionId, setSelectedExpressionId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  const allMatched = matchedIds.length === EXPRESSION_MATCHES.length;

  const handleExpressionTap = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedExpressionId(id === selectedExpressionId ? null : id);
    setFeedback({
      type: 'info',
      text: 'Now tap the matching meaning card.',
    });
  };

  const handleMeaningTap = (meaningItemId: string) => {
    if (matchedIds.includes(meaningItemId)) return;

    if (!selectedExpressionId) {
      setFeedback({
        type: 'info',
        text: 'First tap an expression on the left (or top) to select it.',
      });
      return;
    }

    if (selectedExpressionId === meaningItemId) {
      const matchedExpr = EXPRESSION_MATCHES.find((e) => e.id === meaningItemId);
      setMatchedIds((prev) => [...prev, meaningItemId]);
      setSelectedExpressionId(null);
      setFeedback({
        type: 'success',
        text: `Matched "${matchedExpr?.expression}" correctly!`,
      });
    } else {
      const selectedExpr = EXPRESSION_MATCHES.find((e) => e.id === selectedExpressionId);
      setFeedback({
        type: 'error',
        text: `Not quite a match for "${selectedExpr?.expression}". Try another meaning!`,
      });
    }
  };

  const handleReset = () => {
    setSelectedExpressionId(null);
    setMatchedIds([]);
    setFeedback(null);
  };

  return (
    <section id="expressions" aria-labelledby="expressions-heading" className="scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#D4584B] mb-1.5">
            Part 3 · English Expression Match
          </p>
          <h2
            id="expressions-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#2C211D]"
          >
            Match 3 Warm Party Expressions
          </h2>
          <p className="text-[15px] text-[#6C5850] mt-2 max-w-2xl">
            Tap an English expression, then tap its matching meaning to unlock phrases you can write in a 1st birthday card.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="text-xs font-semibold text-[#6C5850] tabular-nums">
            {matchedIds.length} / {EXPRESSION_MATCHES.length} Matched
          </span>
          {matchedIds.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#8A614E]/20 bg-[#FFFDF8] hover:bg-[#F8EFE0] text-xs font-semibold text-[#2C211D] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="rounded-3xl hanji-surface bojagi-frame p-6 sm:p-8 space-y-6">
        {/* Live Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`rounded-2xl px-4 py-3 flex items-center gap-2.5 text-sm font-medium ${
              feedback.type === 'success'
                ? 'bg-[#E5F3ED] text-[#1D543F]'
                : feedback.type === 'error'
                ? 'bg-[#FCE5E2] text-[#9E352B]'
                : 'bg-[#FEF5D4] text-[#2C211D]'
            }`}
          >
            {feedback.type === 'success' && (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#2D7A5E]" aria-hidden="true" />
            )}
            {feedback.type === 'error' && (
              <AlertCircle className="w-4 h-4 shrink-0 text-[#D4584B]" aria-hidden="true" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Two-column Matching Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Expressions Column */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#6C5850]">
              1. Tap an Expression
            </p>
            {EXPRESSION_MATCHES.map((item, idx) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedExpressionId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleExpressionTap(item.id)}
                  className={`w-full min-h-[68px] p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all duration-150 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86B5E] ${
                    isMatched
                      ? 'bg-[#E5F3ED] border-[#2D7A5E] text-[#1D543F]'
                      : isSelected
                      ? 'bg-[#FEF5D4] border-[#E86B5E] text-[#2C211D] shadow-xs'
                      : 'bg-[#FFFDF8] border-[#8A614E]/20 text-[#2C211D] hover:bg-[#F8EFE0]'
                  }`}
                >
                  <div>
                    <span className="block font-display text-lg font-semibold">
                      {item.expression}
                    </span>
                    <span className="block text-xs opacity-75">
                      {item.partOfSpeech} · Expression {idx + 1}
                    </span>
                  </div>

                  {isMatched ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D7A5E] whitespace-nowrap shrink-0">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Matched</span>
                    </span>
                  ) : isSelected ? (
                    <span className="text-xs font-semibold text-[#D4584B] whitespace-nowrap shrink-0">
                      Selected
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Meanings Column */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#6C5850]">
              2. Tap Its Meaning
            </p>
            {MEANING_CARDS.map((item) => {
              const isMatched = matchedIds.includes(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleMeaningTap(item.id)}
                  className={`w-full min-h-[68px] p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all duration-150 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86B5E] ${
                    isMatched
                      ? 'bg-[#E5F3ED] border-[#2D7A5E] text-[#1D543F]'
                      : selectedExpressionId
                      ? 'bg-[#FFFDF8] border-[#E86B5E]/40 text-[#2C211D] hover:bg-[#FEF5D4]'
                      : 'bg-[#FFFDF8] border-[#8A614E]/20 text-[#2C211D] hover:bg-[#F8EFE0]'
                  }`}
                >
                  <p className="text-sm sm:text-[15px] leading-snug">{item.meaning}</p>
                  {isMatched && (
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-[#2D7A5E]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unlocked Party Phrasebook when all 3 match */}
        {allMatched && (
          <div className="pt-6 border-t border-[#8A614E]/15 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#2D7A5E]">
                  All 3 Matched · Guest Phrasebook Unlocked
                </p>
                <h3 className="font-display text-xl font-semibold text-[#2C211D]">
                  Ready to Share at a Doljanchi
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EXPRESSION_MATCHES.map((item) => (
                <div key={item.id} className="rounded-2xl bg-[#FEF5D4] p-4 space-y-1.5">
                  <p className="font-display text-base font-semibold text-[#2C211D]">
                    {item.expression}
                  </p>
                  <p className="text-sm text-[#473832] leading-relaxed">
                    {item.partyExample}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
