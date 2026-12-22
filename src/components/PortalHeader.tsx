import React from 'react';
import { Bell, Lock } from 'lucide-react';
import { PerspectiveMode, PortalTab } from '../types/portal';

interface PortalHeaderProps {
  activeTab: PortalTab;
  onSelectTab: (tab: PortalTab) => void;
  perspective: PerspectiveMode;
  onChangePerspective: (mode: PerspectiveMode) => void;
  alertCount: number;
  onOpenAlertsInfo: () => void;
}

const PERSPECTIVES: { id: PerspectiveMode; label: string }[] = [
  { id: 'elite_pro', label: 'Elite Pro' },
  { id: 'free_teaser', label: 'Free Teaser' },
  { id: 'bo_beast_vip', label: 'BO Beast VIP' },
];

export const PortalHeader: React.FC<PortalHeaderProps> = ({
  activeTab,
  onSelectTab,
  perspective,
  onChangePerspective,
  alertCount,
  onOpenAlertsInfo,
}) => {
  const isFree = perspective === 'free_teaser';

  const navLinks: { id: PortalTab; href: string; label: string; locked?: boolean }[] = [
    { id: 'market', href: '#market', label: 'Market Overview' },
    { id: 'calls', href: '#calls', label: 'Premium Calls', locked: isFree },
    { id: 'vault', href: '#vault', label: 'Research Vault', locked: isFree },
    { id: 'upgrade', href: '#upgrade', label: 'Membership' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272e] bg-[#0d0d11]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
        {/* Clean Demo Client Portal Brand with Real Logo */}
        <a
          href="#market"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('market');
          }}
          className="flex items-center gap-3"
        >
          <img
            src="/images/vintushtech-logo.png"
            alt="vintushtech logo"
            className="h-9 w-9 rounded-full border border-[#27272e] bg-white object-contain p-0.5"
          />
          <div>
            <span className="block text-sm font-bold tracking-tight text-white">
              DEMO CLIENT PORTAL
            </span>
            <span className="block text-[11px] font-medium text-zinc-400">
              Private Wealth &amp; Research
            </span>
          </div>
        </a>

        {/* Simple Clean Portal Route Links (No Scroll) */}
        <nav aria-label="Portal navigation" className="flex flex-wrap items-center gap-2 sm:gap-5">
          {navLinks.map((link) => {
            const active = activeTab === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectTab(link.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-[#09090b]'
                    : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-white'
                }`}
              >
                {link.locked && <Lock className="h-3 w-3 text-[#dc2626]" />}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Clean Perspective Switcher + Alert Bell */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Demo Perspective Switcher"
            className="flex items-center gap-1 rounded-full border border-[#27272e] bg-[#16161b] p-1"
          >
            {PERSPECTIVES.map((p) => {
              const active = perspective === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onChangePerspective(p.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-[#f59e0b] text-[#09090b]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenAlertsInfo}
            aria-label="Session price alerts"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#27272e] bg-[#16161b] text-zinc-200 transition hover:border-zinc-500 hover:text-white"
          >
            <Bell className="h-4 w-4" />
            {alertCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#16a34a] px-1 text-[10px] font-bold text-white">
                {alertCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
