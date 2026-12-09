import { useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { BAWSALA_LOGO_URL, BAWSALA_URL } from '@/lib/constants';

type TabKey = 'home' | 'exams' | 'instructions' | 'manage';

const navItems: { key: TabKey; label: string }[] = [
  { key: 'home', label: 'الرئيسية' },
  { key: 'exams', label: 'امتحانات المستوى' },
  { key: 'instructions', label: 'تعليمات الامتحان' },
  { key: 'manage', label: 'إدارة الأسئلة' },
];

type HeaderProps = {
  active: TabKey;
  onNavigate: (tab: TabKey) => void;
};

export default function Header({ active, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (tab: TabKey) => {
    onNavigate(tab);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href={BAWSALA_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 shrink-0"
            title="جامعة مؤتة - Mutah University × بوصلة"
          >
            <span className="flex items-center gap-2 rounded-xl border border-line bg-maroon-50 px-3 py-1.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-maroon font-cairo text-sm font-extrabold text-gold">
                م
              </span>
              <span className="hidden sm:block text-right leading-tight">
                <span className="block text-[13px] font-bold text-ink">جامعة مؤتة</span>
                <span className="block text-[10px] font-semibold text-muted">Mutah University</span>
              </span>
            </span>
            <span className="hidden h-8 w-px bg-line sm:block" />
            <span className="flex items-center gap-2">
              <img
                src={BAWSALA_LOGO_URL}
                alt="بوصلة"
                className="h-9 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="hidden text-xl font-extrabold text-maroon font-cairo">بوصلة</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => go(item.key)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 ${
                  active === item.key
                    ? 'bg-maroon text-white shadow-card'
                    : 'text-ink hover:bg-maroon-50 hover:text-maroon'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={BAWSALA_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold text-ink transition-colors duration-200 hover:bg-maroon-50 hover:text-maroon"
            >
              موقع بوصلة
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </nav>

          <div className="hidden xl:block">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
              <span className="h-2 w-2 rounded-full bg-gold" />
              Made by Zaid Alhassis | DM: 0795703485
            </span>
          </div>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-line text-maroon"
            aria-label="القائمة"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-line bg-white px-4 pb-4 pt-2 animate-fade-in">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => go(item.key)}
                className={`rounded-full px-4 py-2.5 text-right text-sm font-bold transition-colors ${
                  active === item.key ? 'bg-maroon text-white' : 'text-ink hover:bg-maroon-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={BAWSALA_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1 rounded-full px-4 py-2.5 text-sm font-bold text-maroon hover:bg-maroon-50"
            >
              موقع بوصلة
              <ExternalLink className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export type { TabKey };
