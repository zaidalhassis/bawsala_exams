import { CREATOR_NAME, CREATOR_PHONE } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <p className="text-center text-xs font-semibold leading-6 text-muted sm:text-sm">
          Made by {CREATOR_NAME} | For contact send a DM on {CREATOR_PHONE}
          <span className="mx-2 text-maroon-200">•</span>
          جميع الحقوق محفوظة - منصة بوصلة × جامعة مؤتة
        </p>
      </div>
    </footer>
  );
}
