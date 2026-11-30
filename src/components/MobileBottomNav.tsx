import { BookOpen, Grid2x2, HelpCircle, Sparkles } from 'lucide-react';
import type { AppSectionId } from './TopBar';

interface MobileBottomNavProps {
  activeSection: AppSectionId;
  onNavigate: (section: AppSectionId) => void;
}

const MOBILE_TABS: { id: AppSectionId; label: string; Icon: typeof BookOpen }[] = [
  { id: 'stories', label: 'Stories', Icon: BookOpen },
  { id: 'table', label: 'Table', Icon: Grid2x2 },
  { id: 'quiz', label: 'Quiz', Icon: HelpCircle },
  { id: 'expressions', label: 'Match', Icon: Sparkles },
];

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-12 bg-[#FFFBF2]/95 backdrop-blur-md border-t border-[#8A614E]/15"
    >
      <div className="grid grid-cols-4 h-full max-w-lg mx-auto">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E86B5E] ${
                isActive ? 'text-[#D4584B]' : 'text-[#6C5850] hover:text-[#2C211D]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap shrink-0">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
