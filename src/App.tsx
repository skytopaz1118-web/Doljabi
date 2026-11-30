import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { TopBar, type AppSectionId } from './components/TopBar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { IllustrationFrame } from './components/IllustrationFrame';
import { StoryDeck } from './components/StoryDeck';
import { TableExplorer } from './components/TableExplorer';
import { MythFactQuiz } from './components/MythFactQuiz';
import { ExpressionMatch } from './components/ExpressionMatch';
import { HERO_ILLUSTRATION } from './data/doljabiData';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSectionId>('stories');

  const navigateToSection = (sectionId: AppSectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const sectionIds: AppSectionId[] = ['stories', 'table', 'quiz', 'expressions'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as AppSectionId);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#FFFBF2] text-[#2C211D] flex flex-col">
      <TopBar activeSection={activeSection} onNavigate={navigateToSection} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-20 lg:pb-16 space-y-16 sm:space-y-20">
        {/* Editorial Hero Split */}
        <section aria-labelledby="hero-heading">
          <div className="rounded-3xl hanji-surface bojagi-frame overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center gap-5">
              <p className="text-xs font-semibold tracking-wide text-[#D4584B]">
                International Guest Guide · Korean 1st Birthday
              </p>

              <h1
                id="hero-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] text-[#2C211D]"
              >
                Why Do Korean Babies Pick Thread, Pencils, and Money?
              </h1>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#473832] max-w-xl">
                Invited to a Korean 1st birthday party (<em>Doljanchi</em>)? Uncover the heartwarming Joseon-era secret behind the <em>Doljabi</em> picking ritual, test your instincts with a 5-question quiz, and learn 3 warm English expressions to share with the family.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigateToSection('stories')}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#E86B5E] hover:bg-[#D4584B] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C211D]"
                >
                  <span>Swipe 4 Story Cards</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateToSection('expressions')}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FEF5D4] hover:bg-[#FCE79C] text-[#2C211D] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86B5E]"
                >
                  Match 3 Expressions
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-[#F8EFE0]">
              <IllustrationFrame
                src={HERO_ILLUSTRATION.imageUrl}
                alt={HERO_ILLUSTRATION.imageAlt}
                fallbackLabel="Doljabi Ritual Table"
                className="lg:h-full"
              />
            </div>
          </div>
        </section>

        {/* Part 1: 4 Swipeable Story Cards */}
        <StoryDeck onCompleteStories={() => navigateToSection('table')} />

        {/* Interactive Cultural Reference: Doljabi Table */}
        <TableExplorer />

        {/* Part 2: 5-Question Myth or Fact Quiz */}
        <MythFactQuiz onCompleteQuiz={() => navigateToSection('expressions')} />

        {/* Part 3: 3 English Expression Matches */}
        <ExpressionMatch />
      </main>

      <footer className="border-t border-[#8A614E]/15 bg-[#F8EFE0]/60 pb-16 lg:pb-8 pt-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#6C5850]">
          <div>
            <p className="font-display font-semibold text-[#2C211D]">Doljabi Secrets</p>
            <p className="text-xs mt-0.5">
              A warm cultural pocket guide for international guests celebrating a Korean first birthday.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <button
              type="button"
              onClick={() => navigateToSection('stories')}
              className="hover:text-[#2C211D] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Story Cards
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('table')}
              className="hover:text-[#2C211D] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Gift Table
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('quiz')}
              className="hover:text-[#2C211D] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Myth or Fact
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('expressions')}
              className="hover:text-[#2C211D] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Expressions
            </button>
          </div>
        </div>
      </footer>

      <MobileBottomNav activeSection={activeSection} onNavigate={navigateToSection} />
    </div>
  );
}
