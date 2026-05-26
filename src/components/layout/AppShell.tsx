import { Outlet, NavLink } from 'react-router-dom';
import { Home, ListOrdered, HeartPulse, Settings } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useTranslation } from 'react-i18next';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function AppShell() {
  const { t } = useTranslation();
  
  return (
    <div className="flex flex-col min-h-[100dvh] bg-mercy-ivory text-mercy-blue">
      <header className="flex-none p-4 text-center border-b border-mercy-blue/10 backdrop-blur-md bg-mercy-ivory/80 sticky top-0 z-10 shadow-sm">
        <h1 className="text-xl font-bold font-serif text-mercy-red tracking-wide">Divine Mercy</h1>
      </header>
      
      <main className="flex-grow overflow-y-auto pb-24 p-4 max-w-2xl mx-auto w-full">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 w-full bg-mercy-ivory border-t border-mercy-blue/10 pb-safe shadow-[0_-5px_15px_-10px_rgba(0,0,0,0.1)] z-20" aria-label="Primary navigation">
        <ul className="flex justify-around items-center h-[72px] max-w-md mx-auto px-4">
          <NavItem to="/" icon={<Home size={24} strokeWidth={1.5} />} label={t('nav.home')} end />
          <NavItem to="/guide" icon={<ListOrdered size={24} strokeWidth={1.5} />} label={t('nav.guide')} />
          <NavItem to="/pray" icon={<HeartPulse size={24} strokeWidth={1.5} />} label={t('nav.pray')} />
          <NavItem to="/settings" icon={<Settings size={24} strokeWidth={1.5} />} label={t('nav.settings')} />
        </ul>
      </nav>
    </div>
  );
}

function NavItem({ to, icon, label, end = false }: { to: string; icon: React.ReactNode; label: string; end?: boolean }) {
  return (
    <li className="flex-1">
      <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
          cn(
            'flex flex-col items-center justify-center w-full h-full pt-2 pb-1 space-y-1 text-[11px] font-medium transition-all duration-200 ease-out',
            isActive 
              ? 'text-mercy-red scale-105' 
              : 'text-mercy-blue/60 hover:text-mercy-blue hover:scale-105'
          )
        }
      >
        {icon}
        <span className="tracking-wide">{label}</span>
      </NavLink>
    </li>
  );
}
