export type AppSectionId = 'stories' | 'table' | 'quiz' | 'expressions';

interface TopBarProps {
  activeSection: AppSectionId;
  onNavigate: (section: AppSectionId) => void;
}

const NAV_ITEMS: { id: AppSectionId; label: string }[] = [
  { id: 'stories', label: 'Story Cards' },
  { id: 'table', label: 'Gift Table' },
  { id: 'quiz', label: 'Myth or Fact' },
  { id: 'expressions', label: 'Expressions' },
];

export function TopBar({ activeSection, onNavigate }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-12 sm:h-14 bg-[#FFFBF2]/92 backdrop-blur-md border-b border-[#8A614E]/15">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#2C211D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E86B5E]"
        >
          Doljabi Secrets
        </a>

        {/* Zone 2: Clean single-line text nav links on desktop */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[44px] px-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86B5E] ${
                  isActive
                    ? 'text-[#2C211D] border-[#E86B5E]'
                    : 'text-[#6C5850] border-transparent hover:text-[#2C211D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="min-h-[40px] sm:min-h-[44px] px-4 py-2 rounded-xl bg-[#E86B5E] hover:bg-[#D4584B] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C211D]"
          >
            Take Quiz
          </button>
        </div>
      </div>
    </header>
  );
}
