import { useState } from 'react';
import { DOLJABI_ITEMS, type DoljabiItemData } from '../data/doljabiData';

function ItemIcon({ id }: { id: string }) {
  switch (id) {
    case 'thread':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="13" y="10" width="22" height="5" rx="2.5" fill="#D8B384" stroke="#2C211D" strokeWidth="1.5" />
          <rect x="13" y="33" width="22" height="5" rx="2.5" fill="#D8B384" stroke="#2C211D" strokeWidth="1.5" />
          <rect x="16" y="15" width="16" height="18" fill="#FFFDF8" stroke="#2C211D" strokeWidth="1.5" />
          <path d="M16 19.5H32M16 24H32M16 28.5H32" stroke="#D8C8B8" strokeWidth="1.2" />
          <path d="M32 30C37 30 39 34 36 37C33 40 27 38 25 42" stroke="#E86B5E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'pencil':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M11 33L31 13L36 18L16 38L9 40L11 33Z" fill="#FCE79C" stroke="#2C211D" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M28 16L33 21" stroke="#2C211D" strokeWidth="1.5" />
          <path d="M31 13L34 10C35.5 8.5 37.5 8.5 39 10C40.5 11.5 40.5 13.5 39 15L36 18" fill="#E86B5E" stroke="#2C211D" strokeWidth="1.5" />
          <path d="M11 33L16 38" stroke="#2C211D" strokeWidth="1.3" />
        </svg>
      );
    case 'money':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="20" cy="26" r="11" fill="#FCE79C" stroke="#2C211D" strokeWidth="1.5" />
          <rect x="17" y="23" width="6" height="6" fill="#FFFBF2" stroke="#2C211D" strokeWidth="1.3" />
          <circle cx="30" cy="19" r="10" fill="#F8D26A" stroke="#2C211D" strokeWidth="1.5" />
          <rect x="27.5" y="16.5" width="5" height="5" fill="#FFFBF2" stroke="#2C211D" strokeWidth="1.3" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M10 27C10 34.5 16 39 24 39C32 39 38 34.5 38 27H10Z" fill="#E86B5E" stroke="#2C211D" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="19" cy="23" r="5" fill="#FFFDF8" stroke="#2C211D" strokeWidth="1.5" />
          <circle cx="29" cy="23" r="5" fill="#FFFDF8" stroke="#2C211D" strokeWidth="1.5" />
          <circle cx="24" cy="18" r="5" fill="#FCE79C" stroke="#2C211D" strokeWidth="1.5" />
        </svg>
      );
    case 'bow':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M16 10C29 14 29 34 16 38" stroke="#A66D43" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="16" y1="10" x2="16" y2="38" stroke="#2C211D" strokeWidth="1.2" />
          <line x1="12" y1="24" x2="38" y2="24" stroke="#2C211D" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M34 20L39 24L34 28" stroke="#E86B5E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M16 12V22C16 26.4 19.6 30 24 30C28.4 30 32 26.4 32 22V12" stroke="#2C211D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 30V35C24 37.8 26.2 40 29 40C31.8 40 34 37.8 34 35V28" stroke="#2C211D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="34" cy="26" r="4" fill="#FCE79C" stroke="#2C211D" strokeWidth="1.5" />
          <circle cx="16" cy="12" r="2" fill="#E86B5E" />
          <circle cx="32" cy="12" r="2" fill="#E86B5E" />
        </svg>
      );
  }
}

export function TableExplorer() {
  const [selectedItem, setSelectedItem] = useState<DoljabiItemData>(DOLJABI_ITEMS[0]);

  return (
    <section id="table" aria-labelledby="table-heading" className="scroll-mt-20">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-wide text-[#D4584B] mb-1.5">
          Interactive Cultural Reference
        </p>
        <h2
          id="table-heading"
          className="font-display text-2xl sm:text-3xl font-semibold text-[#2C211D]"
        >
          What Is Placed on the Doljabi Table?
        </h2>
        <p className="text-[15px] text-[#6C5850] mt-2 max-w-2xl">
          Tap any object below to see why Korean parents place it in front of a 1-year-old and how its meaning connects back to Joseon history.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Item Selection Grid */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {DOLJABI_ITEMS.map((item) => {
            const isSelected = item.id === selectedItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-pressed={isSelected}
                className={`min-h-[108px] p-4 rounded-2xl text-left flex flex-col items-start justify-between gap-3 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86B5E] ${
                  isSelected
                    ? 'bg-[#FEF5D4] border border-[#E86B5E] shadow-sm'
                    : 'hanji-surface border border-[#8A614E]/15 hover:bg-[#F8EFE0]'
                }`}
              >
                <ItemIcon id={item.id} />
                <span className="font-display text-base font-semibold text-[#2C211D] leading-tight">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Item Detail Panel */}
        <div className="lg:col-span-5 rounded-3xl hanji-surface bojagi-frame p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FEF5D4] flex items-center justify-center shrink-0">
                <ItemIcon id={selectedItem.id} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#D4584B]">Selected Ritual Item</p>
                <h3 className="font-display text-2xl font-semibold text-[#2C211D]">
                  {selectedItem.name}
                </h3>
              </div>
            </div>

            <div className="pt-4 border-t border-[#8A614E]/12 space-y-3">
              <div>
                <p className="text-xs font-semibold text-[#6C5850]">Joseon-Era Root</p>
                <p className="text-[15px] text-[#2C211D] mt-0.5 leading-relaxed">
                  {selectedItem.joseonRoot}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#6C5850]">What It Symbolizes</p>
                <p className="text-[15px] text-[#2C211D] mt-0.5 leading-relaxed">
                  {selectedItem.modernMeaning}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FCE5E2] p-4">
            <p className="text-xs font-semibold text-[#B9463B]">Guest Etiquette Tip</p>
            <p className="text-sm text-[#2C211D] mt-1 leading-relaxed">
              {selectedItem.guestTip}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
