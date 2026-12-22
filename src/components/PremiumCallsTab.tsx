import React, { useMemo, useState } from 'react';
import {
  BellPlus,
  CheckCircle2,
  Clock,
  Lock,
  RotateCcw,
  Search,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  CallStatus,
  CallTier,
  EquityCall,
  PerspectiveMode,
  PriceAlert,
} from '../types/portal';
import {
  computePnlPct,
  computeUpsidePct,
  formatInr,
  formatWholeInr,
} from '../utils/formatters';
import { BlurGateOverlay } from './BlurGateOverlay';

interface PremiumCallsTabProps {
  perspective: PerspectiveMode;
  calls: EquityCall[];
  selectedTierFilter: CallTier | 'ALL';
  onChangeTierFilter: (tier: CallTier | 'ALL') => void;
  alerts: PriceAlert[];
  onSaveAlert: (call: EquityCall, alertType: 'TARGET' | 'STOP_LOSS', price: number) => void;
  onSimulateAlertTrigger: (symbol: string, price: number) => void;
  onSwitchPerspective: (mode: PerspectiveMode) => void;
  onViewPlans: () => void;
}

const TIER_PILLS: { id: CallTier | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All Calls' },
  { id: 'SWING_SNIPER', label: 'Swing Sniper' },
  { id: 'BO_BEAST', label: 'BO Beast' },
  { id: 'VALUE_HUNTER', label: 'Value Hunter' },
];

const STATUS_TABS: { id: CallStatus | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All Status' },
  { id: 'OPEN', label: 'Open Trades' },
  { id: 'CLOSED', label: 'Closed / Realized' },
  { id: 'CANCELLED', label: 'Cancelled' },
];

export const PremiumCallsTab: React.FC<PremiumCallsTabProps> = ({
  perspective,
  calls,
  selectedTierFilter,
  onChangeTierFilter,
  alerts,
  onSaveAlert,
  onSimulateAlertTrigger,
  onSwitchPerspective,
  onViewPlans,
}) => {
  const [statusFilter, setStatusFilter] = useState<CallStatus | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCallId, setSelectedCallId] = useState<string>(calls[0]?.id ?? '');
  const [alertModalCall, setAlertModalCall] = useState<EquityCall | null>(null);
  const [alertType, setAlertType] = useState<'TARGET' | 'STOP_LOSS'>('TARGET');
  const [alertPriceInput, setAlertPriceInput] = useState('');

  const filteredCalls = useMemo(() => {
    return calls.filter((c) => {
      if (selectedTierFilter !== 'ALL' && c.tier !== selectedTierFilter) return false;
      if (statusFilter === 'OPEN') {
        if (c.status !== 'OPEN' && c.status !== 'TARGET_ACHIEVED') return false;
      } else if (statusFilter !== 'ALL' && c.status !== statusFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        if (
          !c.symbol.toLowerCase().includes(q) &&
          !c.companyName.toLowerCase().includes(q) &&
          !c.sector.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [calls, selectedTierFilter, statusFilter, searchQuery]);

  if (perspective === 'free_teaser') {
    return (
      <BlurGateOverlay
        sectionName="Premium Equity Calls"
        onViewPlans={onViewPlans}
        onSwitchPerspective={onSwitchPerspective}
      />
    );
  }

  const isTierUnlocked = (tier: CallTier) => {
    if (perspective === 'elite_pro') return true;
    if (perspective === 'bo_beast_vip') return tier === 'BO_BEAST';
    return false;
  };

  const selectedCall =
    calls.find((c) => c.id === selectedCallId) ?? filteredCalls[0] ?? calls[0];
  const selectedCallLocked = selectedCall ? !isTierUnlocked(selectedCall.tier) : false;

  const openAlertModal = (call: EquityCall) => {
    setAlertModalCall(call);
    setAlertType('TARGET');
    setAlertPriceInput(String(call.target));
  };

  const handleReset = () => {
    onChangeTierFilter('ALL');
    setStatusFilter('ALL');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#fafafa]">
      {/* Obsidian Execution Desk Sub-Hero */}
      <section className="border-b border-[#27272e] bg-[#0d0d11] px-4 py-6 text-white sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#f59e0b]">
              Institutional Execution Desk
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Premium Equity Calls &amp; Live Trade Timeline
            </h1>
            <p className="mt-0.5 text-xs text-zinc-400">
              {perspective === 'bo_beast_vip'
                ? 'BO Beast VIP Perspective: BO Beast calls unlocked; Swing Sniper & Value Hunter isolated.'
                : 'Elite Pro Perspective: BO Beast, Swing Sniper & Value Hunter mandates unlocked.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#27272e] bg-[#16161b] px-3.5 py-1.5 text-xs font-semibold text-[#f59e0b]">
              {calls.length} Research Calls
            </span>
            <span className="rounded-full bg-[#f0fdf4] px-3.5 py-1.5 text-xs font-semibold text-[#16a34a]">
              {alerts.length} Session Alert{alerts.length === 1 ? '' : 's'} Saved
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-7 sm:px-6 lg:px-10">
        {/* Filter Toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#e4e4e7] bg-white p-4 shadow-sm xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {TIER_PILLS.map((tp) => {
              const active = selectedTierFilter === tp.id;
              const locked =
                tp.id !== 'ALL' &&
                perspective === 'bo_beast_vip' &&
                tp.id !== 'BO_BEAST';
              return (
                <button
                  key={tp.id}
                  type="button"
                  onClick={() => onChangeTierFilter(tp.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#09090b] text-white'
                      : 'border border-[#e4e4e7] bg-[#fafafa] text-[#27272a] hover:border-[#09090b]'
                  }`}
                >
                  {locked && <Lock className="h-3 w-3 text-[#d97706]" />}
                  {tp.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {STATUS_TABS.map((st) => {
              const active = statusFilter === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-[#f4f4f5] font-semibold text-[#09090b]'
                      : 'text-[#52525b] hover:bg-[#fafafa] hover:text-[#09090b]'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525b]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search symbol (e.g. TRENT)..."
                aria-label="Search equity symbol"
                className="w-full rounded-full border border-[#e4e4e7] bg-[#fafafa] py-1.5 pl-8 pr-3 text-xs text-[#09090b] placeholder:text-[#52525b] focus:border-[#09090b] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-full border border-[#e4e4e7] bg-white px-3 py-1.5 text-xs font-semibold text-[#09090b] transition hover:bg-[#f4f4f5]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        {/* Execution Grid + Expandable Thesis Drawer */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 cols: 2-column Call Cards */}
          <div className="space-y-4 lg:col-span-8">
            {filteredCalls.length === 0 ? (
              <div className="rounded-2xl border border-[#e4e4e7] bg-white p-10 text-center">
                <p className="text-sm font-semibold text-[#09090b]">
                  No equity calls match your current filter.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-3 rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredCalls.map((call) => {
                  const unlocked = isTierUnlocked(call.tier);
                  const pnl = computePnlPct(call.cmp, call.entryMin, call.entryMax);
                  const upside = computeUpsidePct(
                    call.target,
                    call.entryMin,
                    call.entryMax
                  );
                  const isGain = pnl >= 0;
                  const isSelected = selectedCall?.id === call.id;
                  const hasAlert = alerts.some((a) => a.callId === call.id);

                  if (!unlocked) {
                    return (
                      <div
                        key={call.id}
                        className="relative overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white p-5 shadow-sm"
                      >
                        <div className="pointer-events-none select-none opacity-45 blur-[5px]">
                          <div className="flex items-center justify-between">
                            <span className="text-base font-bold text-[#09090b]">
                              ••••••••
                            </span>
                            <span className="rounded-full bg-[#f4f4f5] px-2.5 py-0.5 text-xs font-semibold">
                              {call.tierLabel}
                            </span>
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                            <div className="rounded-xl bg-[#fafafa] p-2.5">
                              CMP: ₹••••.••
                            </div>
                            <div className="rounded-xl bg-[#fafafa] p-2.5">
                              Target: ₹••••.••
                            </div>
                          </div>
                        </div>

                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 p-5 text-center backdrop-blur-[2px]">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#fffbeb] px-3 py-1 text-[11px] font-semibold text-[#d97706]">
                            <Lock className="h-3 w-3" />
                            {call.tierLabel} Tier Locked
                          </span>
                          <p className="mt-2 text-xs font-medium text-[#27272a]">
                            BO Beast VIP isolates non-BO Beast desks.
                          </p>
                          <div className="mt-3 flex gap-2">
                            <button
                              type="button"
                              onClick={() => onSwitchPerspective('elite_pro')}
                              className="rounded-full bg-[#09090b] px-3.5 py-1.5 text-[11px] font-semibold text-white"
                            >
                              Switch to Elite Pro
                            </button>
                            <button
                              type="button"
                              onClick={onViewPlans}
                              className="rounded-full border border-[#e4e4e7] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#09090b]"
                            >
                              Upgrade
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <article
                      key={call.id}
                      onClick={() => setSelectedCallId(call.id)}
                      className={`cursor-pointer rounded-2xl border bg-white p-5 shadow-sm transition ${
                        isSelected
                          ? 'border-[#09090b] ring-1 ring-[#09090b]'
                          : 'border-[#e4e4e7] hover:border-zinc-400'
                      }`}
                    >
                      {/* Top Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-[#09090b]">
                              {call.symbol}
                            </h3>
                            <span className="rounded-full bg-[#f4f4f5] px-2.5 py-0.5 text-[10px] font-semibold text-[#27272a]">
                              {call.tierLabel}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#52525b]">
                            {call.companyName} · {call.exchange}
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            call.status === 'TARGET_ACHIEVED' ||
                            call.status === 'CLOSED'
                              ? 'bg-[#f0fdf4] text-[#16a34a]'
                              : call.status === 'CANCELLED'
                                ? 'bg-[#fef2f2] text-[#dc2626]'
                                : 'bg-[#f4f4f5] text-[#09090b]'
                          }`}
                        >
                          {call.status === 'TARGET_ACHIEVED' && (
                            <CheckCircle2 className="h-3 w-3" />
                          )}
                          {call.status === 'TARGET_ACHIEVED'
                            ? 'Target Achieved'
                            : call.status === 'CLOSED'
                              ? 'Closed / Realized'
                              : call.status === 'CANCELLED'
                                ? 'Cancelled'
                                : 'Open Trade'}
                        </span>
                      </div>

                      {/* 4-Column Execution Grid */}
                      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        <div className="rounded-xl bg-[#fafafa] p-2.5">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-[#52525b]">
                            {call.action} · CMP
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#09090b]">
                            ₹{formatInr(call.cmp)}
                          </p>
                          <p
                            className={`mt-0.5 inline-flex items-center gap-0.5 text-[10px] font-semibold ${
                              isGain ? 'text-[#16a34a]' : 'text-[#dc2626]'
                            }`}
                          >
                            {isGain ? (
                              <TrendingUp className="h-2.5 w-2.5" />
                            ) : (
                              <TrendingDown className="h-2.5 w-2.5" />
                            )}
                            {isGain ? 'UP +' : 'DOWN '}
                            {pnl.toFixed(1)}%
                          </p>
                        </div>

                        <div className="rounded-xl bg-[#fafafa] p-2.5">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-[#52525b]">
                            Entry Range
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#09090b]">
                            ₹{formatWholeInr(call.entryMin)}-
                            {formatWholeInr(call.entryMax)}
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#52525b]">
                            {call.timeframe}
                          </p>
                        </div>

                        <div className="rounded-xl bg-[#fafafa] p-2.5">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-[#52525b]">
                            Target
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#09090b]">
                            ₹{formatWholeInr(call.target)}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold text-[#16a34a]">
                            +{upside.toFixed(1)}%{' '}
                            {call.status === 'TARGET_ACHIEVED' ? 'Hit' : 'Upside'}
                          </p>
                        </div>

                        <div className="rounded-xl bg-[#fafafa] p-2.5">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-[#52525b]">
                            Hard SL
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#09090b]">
                            ₹{formatWholeInr(call.stopLoss)}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold text-[#dc2626]">
                            R:R {call.riskReward}
                          </p>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e4e7] pt-3">
                        <span className="text-[11px] text-[#52525b]">
                          {call.updatedAt}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openAlertModal(call);
                            }}
                            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                              hasAlert
                                ? 'border-[#16a34a] bg-[#f0fdf4] text-[#16a34a]'
                                : 'border-[#e4e4e7] bg-white text-[#09090b] hover:border-[#09090b]'
                            }`}
                          >
                            <BellPlus className="h-3 w-3" />
                            {hasAlert ? 'Alert Saved' : 'Set Alert'}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCallId(call.id);
                            }}
                            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                              isSelected
                                ? 'bg-[#09090b] text-white'
                                : 'bg-[#f4f4f5] text-[#09090b] hover:bg-zinc-200'
                            }`}
                          >
                            {isSelected ? 'Thesis Open' : 'View Thesis'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 4 cols: Expandable Thesis & Live Trade Updates Drawer */}
          <aside className="lg:col-span-4">
            {selectedCall && !selectedCallLocked ? (
              <div className="sticky top-24 space-y-4 rounded-[20px] border border-[#27272e] bg-[#0d0d11] p-5 text-white shadow-xl">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#f59e0b]">
                      Conviction Thesis &amp; Timeline
                    </span>
                    <h2 className="mt-0.5 text-lg font-semibold text-white">
                      {selectedCall.symbol} ({selectedCall.exchange})
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#27272e] bg-[#16161b] px-3 py-1 text-[11px] font-semibold text-[#f59e0b]">
                    {selectedCall.tierLabel}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-zinc-300">
                  {selectedCall.thesis}
                </p>

                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Key Institutional Catalysts
                  </p>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    {selectedCall.catalysts.map((cat) => (
                      <li key={cat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f59e0b]" />
                        <span>{cat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Trade Timeline */}
                <div className="space-y-3 rounded-2xl border border-[#27272e] bg-[#16161b] p-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#f59e0b]">
                    <Clock className="h-3.5 w-3.5" />
                    Live Trade Updates
                  </p>
                  <div className="space-y-3">
                    {selectedCall.timeline.map((ev, idx) => (
                      <div
                        key={`${ev.timestamp}-${idx}`}
                        className="border-l-2 border-[#27272e] pl-3"
                      >
                        <p className="text-[10px] font-semibold text-zinc-400">
                          {ev.timestamp}
                        </p>
                        <p className="text-xs font-semibold text-white">{ev.title}</p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">
                          {ev.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => openAlertModal(selectedCall)}
                    className="flex-1 rounded-full bg-[#f59e0b] px-4 py-2.5 text-xs font-semibold text-[#09090b] transition hover:bg-amber-400"
                  >
                    Set Price Alert
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSimulateAlertTrigger(selectedCall.symbol, selectedCall.target)
                    }
                    className="rounded-full border border-[#27272e] bg-[#16161b] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-zinc-500"
                  >
                    Simulate Trigger
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#e4e4e7] bg-white p-6 text-center">
                <ShieldAlert className="mx-auto h-6 w-6 text-[#d97706]" />
                <p className="mt-2 text-sm font-semibold text-[#09090b]">
                  Select an unlocked call to inspect thesis
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* Set Price Alert Modal (Saved to sessionStorage) */}
      {alertModalCall && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="alert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-[20px] border border-[#e4e4e7] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="rounded-full bg-[#f4f4f5] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#09090b]">
                  Session Price Alert
                </span>
                <h3
                  id="alert-modal-title"
                  className="mt-1 text-lg font-semibold text-[#09090b]"
                >
                  Set Alert for {alertModalCall.symbol}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAlertModalCall(null)}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#09090b]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {(['TARGET', 'STOP_LOSS'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setAlertType(type);
                      setAlertPriceInput(
                        String(
                          type === 'TARGET'
                            ? alertModalCall.target
                            : alertModalCall.stopLoss
                        )
                      );
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      alertType === type
                        ? 'border-[#09090b] bg-[#09090b] text-white'
                        : 'border-[#e4e4e7] bg-[#fafafa] text-[#27272a]'
                    }`}
                  >
                    {type === 'TARGET' ? 'Target Cross' : 'Hard SL Guardrail'}
                  </button>
                ))}
              </div>

              <div>
                <label
                  htmlFor="alert-trigger-price"
                  className="block text-xs font-semibold text-[#27272a]"
                >
                  Trigger Price (₹)
                </label>
                <input
                  id="alert-trigger-price"
                  type="number"
                  step="0.05"
                  value={alertPriceInput}
                  onChange={(e) => setAlertPriceInput(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-2.5 text-sm font-semibold text-[#09090b] focus:border-[#09090b] focus:bg-white focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-[#52525b]">
                  Saved locally in your browser sessionStorage for this demo session.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const parsed = Number(alertPriceInput);
                    if (!Number.isFinite(parsed) || parsed <= 0) return;
                    onSaveAlert(alertModalCall, alertType, parsed);
                    setAlertModalCall(null);
                  }}
                  className="flex-1 rounded-full bg-[#09090b] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
                >
                  Save Alert to Session
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const parsed = Number(alertPriceInput) || alertModalCall.target;
                    onSaveAlert(alertModalCall, alertType, parsed);
                    onSimulateAlertTrigger(alertModalCall.symbol, parsed);
                    setAlertModalCall(null);
                  }}
                  className="rounded-full border border-[#e4e4e7] bg-white px-4 py-2.5 text-xs font-semibold text-[#09090b] transition hover:bg-[#fafafa]"
                >
                  Save &amp; Test Toast
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
