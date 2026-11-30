import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/doljabiData';

interface MythFactQuizProps {
  onCompleteQuiz?: () => void;
}

export function MythFactQuiz({ onCompleteQuiz }: MythFactQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentIdx];
  const hasAnswered = selectedChoice !== null;
  const isCorrect = hasAnswered && selectedChoice === question.isFact;

  const handleSelect = (choiceIsFact: boolean) => {
    if (hasAnswered) return;
    setSelectedChoice(choiceIsFact);
    if (choiceIsFact === question.isFact) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < total - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedChoice(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedChoice(null);
    setScore(0);
    setIsFinished(false);
  };

  const getRankMessage = (finalScore: number) => {
    if (finalScore === 5) return 'Honorary Joseon Historian — you know every secret on the table!';
    if (finalScore >= 3) return 'Thoughtful Doljanchi Guest — you are ready to cheer on the birthday baby.';
    return 'Curious First-Timer — you just uncovered the warmest traditions behind Doljabi!';
  };

  return (
    <section id="quiz" aria-labelledby="quiz-heading" className="scroll-mt-20">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-wide text-[#D4584B] mb-1.5">
          Part 2 · 5-Question Quiz
        </p>
        <h2
          id="quiz-heading"
          className="font-display text-2xl sm:text-3xl font-semibold text-[#2C211D]"
        >
          Myth or Fact?
        </h2>
        <p className="text-[15px] text-[#6C5850] mt-2 max-w-2xl">
          Test what you know about Korea’s 1st birthday celebration before the baby makes the big pick.
        </p>
      </div>

      <div className="rounded-3xl hanji-surface bojagi-frame p-6 sm:p-8">
        {!isFinished ? (
          <div className="space-y-6">
            {/* Progress Row */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#6C5850]">
                <span className="tabular-nums">
                  Question {currentIdx + 1} of {total}
                </span>
                <span className="tabular-nums">
                  Score: {score} / {total} · {question.relatedItem}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F8EFE0] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#E86B5E] transition-all duration-200"
                  style={{ width: `${((currentIdx + (hasAnswered ? 1 : 0)) / total) * 100}%` }}
                />
              </div>
            </div>

            {/* Statement */}
            <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#2C211D] max-w-3xl">
              “{question.statement}”
            </h3>

            {/* Myth / Fact Touch Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: 'Fact', value: true, hint: 'True Korean tradition' },
                { label: 'Myth', value: false, hint: 'Common misconception' },
              ].map((option) => {
                const isThisSelected = selectedChoice === option.value;
                const isOptionCorrectAnswer = option.value === question.isFact;

                let buttonStyle =
                  'bg-[#FFFDF8] border-[#8A614E]/20 text-[#2C211D] hover:bg-[#FEF5D4]';

                if (hasAnswered) {
                  if (isOptionCorrectAnswer) {
                    buttonStyle = 'bg-[#E5F3ED] border-[#2D7A5E] text-[#1D543F]';
                  } else if (isThisSelected) {
                    buttonStyle = 'bg-[#FCE5E2] border-[#D4584B] text-[#9E352B]';
                  } else {
                    buttonStyle = 'bg-[#FFFDF8] border-[#8A614E]/12 text-[#6C5850] opacity-65';
                  }
                }

                return (
                  <button
                    key={option.label}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelect(option.value)}
                    className={`min-h-[60px] p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86B5E] ${buttonStyle}`}
                  >
                    <div>
                      <span className="block font-display text-lg font-semibold">
                        {option.label}
                      </span>
                      <span className="block text-xs opacity-80">{option.hint}</span>
                    </div>
                    {hasAnswered && isOptionCorrectAnswer && (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-[#2D7A5E]" aria-hidden="true" />
                    )}
                    {hasAnswered && isThisSelected && !isOptionCorrectAnswer && (
                      <XCircle className="w-5 h-5 shrink-0 text-[#D4584B]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dual-coded Feedback & Next */}
            {hasAnswered && (
              <div className="pt-4 border-t border-[#8A614E]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#2D7A5E] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#D4584B] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        isCorrect ? 'text-[#2D7A5E]' : 'text-[#D4584B]'
                      }`}
                    >
                      {isCorrect ? 'Correct!' : 'Not quite —'} Answer: {question.isFact ? 'Fact' : 'Myth'}
                    </p>
                    <p className="text-[15px] text-[#2C211D] mt-0.5 leading-relaxed">
                      {question.explanation}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#E86B5E] hover:bg-[#D4584B] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C211D]"
                >
                  <span>{currentIdx < total - 1 ? 'Next Question' : 'See Final Score'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="py-4 text-center max-w-lg mx-auto space-y-5">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FEF5D4] text-[#D4584B]">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#D4584B] tabular-nums">
                Quiz Complete · {score} out of {total} Correct
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2C211D]">
                You Scored {score} / {total}
              </h3>
              <p className="text-[15px] text-[#473832] leading-relaxed">
                {getRankMessage(score)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl border border-[#8A614E]/20 bg-[#FFFDF8] hover:bg-[#F8EFE0] text-[#2C211D] text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
              {onCompleteQuiz && (
                <button
                  type="button"
                  onClick={onCompleteQuiz}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#E86B5E] hover:bg-[#D4584B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
                >
                  <span>Match 3 Expressions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
