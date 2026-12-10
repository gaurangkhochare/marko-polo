import { MarketingNav } from './MarketingNav';
import { MarketingFooter } from './MarketingFooter';

export function MarketingShell({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`marketing-shell h-dvh overflow-y-auto scroll-smooth bg-slate-950 text-slate-100 ${className}`}>
      <MarketingNav />
      <main className="mx-auto w-full max-w-6xl px-6">{children}</main>
      <MarketingFooter />
    </div>
  );
}
