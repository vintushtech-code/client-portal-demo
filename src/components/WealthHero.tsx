import React from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck, Star } from 'lucide-react';
import { CallTier, PerspectiveMode, PortalTab } from '../types/portal';

interface WealthHeroProps {
  perspective: PerspectiveMode;
  onExploreCalls: (tier?: CallTier) => void;
  onNavigateTab: (tab: PortalTab) => void;
}

const STRATEGY_CARDS: {
  tier: CallTier;
  title: string;
  price: string;
  rating: string;
  subtitle: string;
  image: string;
}[] = [
  {
    tier: 'BO_BEAST',
    title: 'BO Beast VIP Desk',
    price: '₹14,999/yr',
    rating: '5.0',
    subtitle: 'High-conviction breakouts',
    image: '/images/wealth-sculpture.jpg',
  },
  {
    tier: 'SWING_SNIPER',
    title: 'Swing Sniper Pro',
    price: '₹19,999/yr',
    rating: '4.9',
    subtitle: '1:2.8 avg risk-reward',
    image: '/images/wealth-boardroom.jpg',
  },
  {
    tier: 'VALUE_HUNTER',
    title: 'Value Hunter Mandate',
    price: '₹17,999/yr',
    rating: '4.8',
    subtitle: 'Long-term wealth compounding',
    image: '/images/wealth-hero.jpg',
  },
];

export const WealthHero: React.FC<WealthHeroProps> = ({
  perspective,
  onExploreCalls,
  onNavigateTab,
}) => {
  const perspectiveBadge =
    perspective === 'elite_pro'
      ? 'ELITE PRO MANDATE · ALL 3 DESKS UNLOCKED'
      : perspective === 'bo_beast_vip'
        ? 'BO BEAST VIP · BREAKOUT DESK ACTIVE'
        : 'FREE TEASER PREVIEW · UPGRADE TO UNLOCK';

  return (
    <section className="bg-[#0d0d11] px-5 pb-12 pt-10 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1280px] space-y-10">
        {/* Clean Non-Overlapping 2-Column Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-[#27272e] bg-[#16161b] px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#f59e0b]">
              {perspectiveBadge}
            </span>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
              WEALTH ENGINEERED
              <br />
              <span className="text-[#f59e0b]">FOR CONVICTION.</span>
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-zinc-400">
              Institutional equity calls, watermarked research dossiers, and SEBI Reg. 25
              E-Sign audit trails crafted for private-wealth clients and advisory mandates.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onExploreCalls()}
                className="inline-flex items-center gap-2 rounded-full bg-[#f59e0b] px-6 py-3 text-xs font-semibold text-[#09090b] transition hover:bg-amber-400"
              >
                Explore Live Calls
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('vault')}
                className="inline-flex items-center gap-2 rounded-full border border-[#27272e] bg-[#16161b] px-6 py-3 text-xs font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-800"
              >
                View Research Vault
              </button>
            </div>

            <div className="grid w-full grid-cols-3 gap-4 rounded-2xl border border-[#27272e] bg-[#16161b] p-5">
              <div>
                <p className="text-base font-bold text-[#f59e0b] sm:text-lg">
                  ₹4,280 Cr+
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-zinc-400">
                  Advisory AUM Tracked
                </p>
              </div>
              <div className="border-l border-[#27272e] pl-4">
                <p className="text-base font-bold text-white sm:text-lg">12,400+</p>
                <p className="mt-0.5 text-[11px] font-medium text-zinc-400">
                  HNI &amp; IA Mandates
                </p>
              </div>
              <div className="border-l border-[#27272e] pl-4">
                <p className="flex items-center gap-1 text-base font-bold text-[#16a34a] sm:text-lg">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  Reg. 25
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-zinc-400">
                  Audit-Ready Trail
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Pure Image Frame + Clean Mandate Strip Below (Zero Overlap) */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-[22px] border border-[#27272e] bg-[#16161b]">
              <img
                src="/images/wealth-hero.jpg"
                alt="Luxury private wealth pavilion illuminated at twilight"
                className="h-[280px] w-full object-cover sm:h-[340px]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#27272e] bg-[#16161b] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#16161b] bg-amber-400 text-[10px] font-bold text-[#09090b]">
                    AM
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#16161b] bg-emerald-400 text-[10px] font-bold text-[#09090b]">
                    RK
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#16161b] bg-zinc-200 text-[10px] font-bold text-[#09090b]">
                    NS
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-white">
                    12,400+ Active HNI Clients
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Illustrative Desk Feed · NSE / BSE
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-[#f0fdf4] px-3 py-1 text-[11px] font-bold text-[#16a34a]">
                UP +18.4% Alpha (Sample)
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 3-Card Strategy Showcase Row */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {STRATEGY_CARDS.map((card) => (
            <button
              key={card.tier}
              type="button"
              onClick={() => onExploreCalls(card.tier)}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#27272e] bg-[#16161b] p-4 text-left transition hover:border-[#f59e0b]/60 hover:bg-[#1c1c23]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-16 w-20 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#f59e0b]">
                    {card.title}
                  </p>
                  <p className="text-xs font-semibold text-[#f59e0b]">{card.price}</p>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-0.5 text-amber-400">
                      <Star className="h-3 w-3 fill-amber-400" />
                      {card.rating}
                    </span>
                    <span>· {card.subtitle}</span>
                  </div>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#27272e] bg-[#0d0d11] text-zinc-300 transition group-hover:border-[#f59e0b] group-hover:bg-[#f59e0b] group-hover:text-[#09090b]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
