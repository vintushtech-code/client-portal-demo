import React from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  CallTier,
  EquityCall,
  KycConsentRecord,
  MarketIndex,
  PerspectiveMode,
  PortalTab,
  TickerItem,
} from '../types/portal';
import { computePnlPct, formatInr, formatWholeInr } from '../utils/formatters';
import { WealthHero } from './WealthHero';

interface MarketOverviewTabProps {
  perspective: PerspectiveMode;
  indices: MarketIndex[];
  tickerItems: TickerItem[];
  tickerPaused: boolean;
  onToggleTicker: () => void;
  calls: EquityCall[];
  kyc: KycConsentRecord;
  onNavigateTab: (tab: PortalTab) => void;
  onExploreCalls: (tier?: CallTier) => void;
}

export const MarketOverviewTab: React.FC<MarketOverviewTabProps> = ({
  perspective,
  indices,
  tickerItems,
  tickerPaused,
  onToggleTicker,
  calls,
  kyc,
  onNavigateTab,
  onExploreCalls,
}) => {
  const isFree = perspective === 'free_teaser';
  const snapshotCalls = calls.slice(0, 5);

  return (
    <div>
      {/* Luxury Wealth Obsidian Hero */}
      <WealthHero
        perspective={perspective}
        onExploreCalls={onExploreCalls}
        onNavigateTab={onNavigateTab}
      />

      {/* TradingView-Style Live Stock Ticker Tape Widget */}
      <div className="border-y border-[#e4e4e7] bg-white px-4 py-3 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <div className="relative flex-1 overflow-hidden">
            <div
              className={`animate-ticker items-center gap-6 ${
                tickerPaused ? 'animate-ticker-paused' : ''
              }`}
            >
              {[...tickerItems, ...tickerItems].map((item, idx) => {
                const isUp = item.changePct >= 0;
                const masked = isFree && item.symbol !== 'NIFTY 50';
                return (
                  <div
                    key={`${item.symbol}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-2.5 border-r border-[#e4e4e7] pr-6 text-xs"
                  >
                    <span className="font-bold tracking-tight text-[#09090b]">
                      {masked ? '••••••••' : item.symbol}
                    </span>
                    <span className="font-semibold text-[#27272a]">
                      {masked ? '₹•••.••' : `₹${formatInr(item.price)}`}
                    </span>
                    <span
                      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isUp
                          ? 'bg-[#f0fdf4] text-[#16a34a]'
                          : 'bg-[#fef2f2] text-[#dc2626]'
                      }`}
                    >
                      {isUp ? 'UP +' : 'DOWN '}
                      {item.changePct.toFixed(2)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTicker}
            aria-pressed={tickerPaused}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1.5 text-[11px] font-semibold text-[#09090b] transition hover:border-[#09090b]"
          >
            {tickerPaused ? (
              <>
                <Play className="h-3 w-3" />
                Resume Ticker
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" />
                Pause Ticker
              </>
            )}
          </button>
        </div>
      </div>

      {/* Spacious Market Overview Body (No Marquee Scroll) */}
      <div className="mx-auto max-w-[1280px] space-y-10 px-5 py-12 sm:px-8 lg:px-10">
        {/* Section Heading + Live Pulse Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#09090b]">
              Market Overview &amp; Active Mandate
            </h2>
            <p className="mt-1 text-xs text-[#52525b]">
              Simulated live market pulse updating every 3s · Perspective:{' '}
              <span className="font-semibold text-[#09090b]">
                {perspective === 'elite_pro'
                  ? 'Elite Pro Client'
                  : perspective === 'bo_beast_vip'
                    ? 'BO Beast VIP'
                    : 'Free Teaser User'}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                isFree
                  ? 'bg-[#fffbeb] text-[#d97706]'
                  : 'bg-[#f0fdf4] text-[#16a34a]'
              }`}
            >
              {isFree
                ? 'Teaser Masking Active'
                : perspective === 'bo_beast_vip'
                  ? 'BO Beast Tier Isolated'
                  : 'All 3 Call Tiers Unlocked'}
            </span>

            <button
              type="button"
              onClick={onToggleTicker}
              aria-pressed={tickerPaused}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-white px-4 py-1.5 text-xs font-semibold text-[#09090b] transition hover:border-[#09090b]"
            >
              {tickerPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume Live Ticks
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Live Ticks
                </>
              )}
            </button>
          </div>
        </div>

        {/* 4 Index Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {indices.map((idx) => {
            const isUp = idx.changePct >= 0;
            return (
              <div
                key={idx.id}
                className="rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-sm transition hover:border-zinc-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#52525b]">{idx.name}</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isUp
                        ? 'bg-[#f0fdf4] text-[#16a34a]'
                        : 'bg-[#fef2f2] text-[#dc2626]'
                    }`}
                  >
                    {isUp ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {isUp ? 'UP +' : 'DOWN '}
                    {idx.changePct.toFixed(2)}%
                  </span>
                </div>
                <p className="mt-3 text-2xl font-bold tracking-tight text-[#09090b]">
                  {formatInr(idx.price)}
                </p>
                <p className="mt-1.5 text-[11px] text-[#52525b]">
                  {idx.change >= 0 ? '+' : ''}
                  {formatInr(idx.change)} pts · {idx.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* 2-Column Content: Left Calls Snapshot + Right Mandate Sidebar */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 8 cols: Momentum Calls Table */}
          <div className="rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-sm lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#09090b]">
                  Momentum Research Calls (Live Snapshot)
                </h3>
                <p className="mt-0.5 text-xs text-[#52525b]">
                  {isFree
                    ? 'Switch to Elite Pro or BO Beast VIP above to unmask equity details.'
                    : 'Click any row to inspect conviction thesis and live trade timeline.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('calls')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-[#fafafa] px-4 py-1.5 text-xs font-semibold text-[#09090b] transition hover:border-[#09090b]"
              >
                View All {calls.length} Calls
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {snapshotCalls.map((call) => {
                const pnl = computePnlPct(call.cmp, call.entryMin, call.entryMax);
                const isGain = pnl >= 0;
                const tierLocked =
                  isFree ||
                  (perspective === 'bo_beast_vip' && call.tier !== 'BO_BEAST');

                return (
                  <button
                    key={call.id}
                    type="button"
                    onClick={() => onExploreCalls(call.tier)}
                    className="grid w-full grid-cols-2 items-center gap-4 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-4 text-left transition hover:border-zinc-400 hover:bg-white sm:grid-cols-5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#09090b]">
                        {tierLocked ? (
                          <span className="inline-flex items-center gap-1.5 text-[#52525b]">
                            <Lock className="h-3.5 w-3.5" />
                            ••••••••
                          </span>
                        ) : (
                          call.symbol
                        )}
                      </p>
                      <span className="mt-1 inline-flex rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#27272a]">
                        {call.tierLabel}
                      </span>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase text-[#52525b]">
                        Entry Range
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#27272a]">
                        {tierLocked
                          ? '₹•••.•• - ₹•••.••'
                          : `₹${formatWholeInr(call.entryMin)}-${formatWholeInr(call.entryMax)}`}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase text-[#52525b]">
                        Live CMP
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#09090b]">
                        {tierLocked ? '₹•••.••' : `₹${formatInr(call.cmp)}`}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase text-[#52525b]">
                        Target / Hard SL
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#27272a]">
                        {tierLocked
                          ? '₹••• / ₹•••'
                          : `₹${formatWholeInr(call.target)} / ₹${formatWholeInr(call.stopLoss)}`}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 sm:justify-end">
                      <span
                        className={`text-xs font-bold ${
                          isGain ? 'text-[#16a34a]' : 'text-[#dc2626]'
                        }`}
                      >
                        {isGain ? 'UP +' : 'DOWN '}
                        {pnl.toFixed(1)}%
                      </span>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          call.status === 'TARGET_ACHIEVED'
                            ? 'bg-[#f0fdf4] text-[#16a34a]'
                            : 'bg-white text-[#09090b]'
                        }`}
                      >
                        {call.status === 'TARGET_ACHIEVED' ? 'Target Hit' : 'Open'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 cols: Active Pass + KYC Status + Audit Shield */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#27272e] bg-[#0d0d11] p-6 text-white shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#f59e0b]">
                  {isFree ? 'Recommended Plan' : 'Active Membership'}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    isFree
                      ? 'bg-[#f59e0b] text-[#09090b]'
                      : 'bg-[#16a34a] text-white'
                  }`}
                >
                  {isFree
                    ? 'FREE TEASER'
                    : perspective === 'bo_beast_vip'
                      ? 'BO BEAST VIP'
                      : 'ELITE PRO'}
                </span>
              </div>

              <h3 className="mt-3 text-base font-semibold text-white">
                {isFree
                  ? 'Swing Sniper Institutional Plan'
                  : perspective === 'bo_beast_vip'
                    ? 'BO Beast VIP Mandate'
                    : 'Elite Pro Institutional Pass'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {isFree
                  ? 'Unlock full equity calls, session alerts & watermarked PDF dossiers.'
                  : perspective === 'bo_beast_vip'
                    ? 'Valid until 31 Dec 2027 · BO Beast desk unlocked; other tiers isolated.'
                    : 'Valid until 31 Dec 2027 · BO Beast, Swing Sniper & Value Hunter all unlocked.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('upgrade')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f59e0b] px-5 py-2.5 text-xs font-semibold text-[#09090b] transition hover:bg-amber-400"
              >
                {isFree ? 'Upgrade Membership' : 'Manage Membership'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#09090b]">
                  Digital KYC &amp; E-Sign Consent
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[11px] font-semibold text-[#16a34a]">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#52525b]">PAN Verification</dt>
                  <dd className="font-semibold text-[#09090b]">
                    Verified ({kyc.panMasked})
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#52525b]">Risk Profile</dt>
                  <dd className="font-semibold text-[#09090b]">{kyc.riskProfile}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#52525b]">Agreement E-Sign</dt>
                  <dd className="font-semibold text-[#09090b]">
                    {kyc.agreementTimestamp}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#09090b]" />
                <h3 className="text-sm font-semibold text-[#09090b]">
                  SEBI Reg. 25 Audit Shield
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#52525b]">
                Timestamped research logs, suitability scoring, and watermarked dossier audit
                records built directly into the client workflow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
