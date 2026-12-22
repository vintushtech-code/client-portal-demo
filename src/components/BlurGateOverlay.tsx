import React from 'react';
import { Check, Lock, Sparkles } from 'lucide-react';
import { PerspectiveMode } from '../types/portal';

interface BlurGateOverlayProps {
  sectionName: string;
  onViewPlans: () => void;
  onSwitchPerspective: (mode: PerspectiveMode) => void;
}

export const BlurGateOverlay: React.FC<BlurGateOverlayProps> = ({
  sectionName,
  onViewPlans,
  onSwitchPerspective,
}) => {
  return (
    <div className="relative flex min-h-[640px] items-center justify-center overflow-hidden bg-[#fafafa] px-5 py-14 sm:px-8 lg:px-10">
      {/* Blurred Underlying Masked Rows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 mx-auto max-w-[1280px] select-none space-y-4 px-5 blur-[8px] sm:px-8 lg:px-10"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#09090b]">
            {sectionName} - Masked Teaser Preview
          </h2>
          <span className="rounded-full bg-[#fef2f2] px-3 py-1 text-xs font-semibold text-[#dc2626]">
            Free Teaser Mode
          </span>
        </div>

        {[1, 2, 3, 4].map((row) => (
          <div
            key={row}
            className="rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-[#09090b]">
                •••••••• (NSE)
              </span>
              <span className="rounded-full bg-[#f4f4f5] px-3 py-1 text-xs font-semibold text-[#09090b]">
                Swing Sniper Mandate
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <span className="font-semibold text-[#16a34a]">
                CMP: ₹••••.•• | UP +•.●%
              </span>
              <span className="font-medium text-[#27272a]">
                Entry: ₹•••.•• - ₹•••.••
              </span>
              <span className="font-medium text-[#16a34a]">
                Target: ₹••••.••
              </span>
              <span className="font-medium text-[#dc2626]">
                Hard SL: ₹•••.••
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Centered Institutional Access Modal (In normal flow for clean spacing, no overlap clip) */}
      <div className="relative z-10 w-full max-w-[540px] overflow-hidden rounded-[22px] border border-[#27272e] bg-[#0d0d11] text-white shadow-2xl">
        <img
          src="/images/wealth-sculpture.jpg"
          alt="Institutional private wealth sculpture"
          className="h-36 w-full object-cover"
        />

        <div className="space-y-5 p-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b]/40 bg-[#16161b] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#f59e0b]">
              <Lock className="h-3 w-3" />
              Institutional Access Required
            </span>
            <h2 className="mt-3 text-xl font-semibold text-white">
              Unlock {sectionName} &amp; Private-Wealth Desk
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Free Teaser accounts can inspect market indices with masked ticker symbols
              (••••••••) and entry prices (₹•••.••). Switch perspective above or activate a
              plan to explore full execution details.
            </p>
          </div>

          <ul className="space-y-2.5 rounded-2xl border border-[#27272e] bg-[#16161b] p-4 text-xs text-zinc-200">
            {[
              'Real-time Swing Sniper, BO Beast & Value Hunter equity calls',
              'Hard Stop-Loss guardrails, R:R ratios & session price alerts',
              'Watermarked 2-page PDF dossiers with live DocumentAccessLog',
              'SEBI Reg. 25 digital KYC & timestamped E-Sign consent trail',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f59e0b]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onViewPlans}
              className="inline-flex items-center gap-2 rounded-full bg-[#f59e0b] px-5 py-2.5 text-xs font-semibold text-[#09090b] transition hover:bg-amber-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              View Membership Plans
            </button>
            <button
              type="button"
              onClick={() => onSwitchPerspective('elite_pro')}
              className="inline-flex items-center gap-2 rounded-full border border-[#27272e] bg-[#16161b] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-800"
            >
              Switch to Elite Pro Demo
            </button>
          </div>

          <p className="text-[11px] font-medium text-[#f59e0b]">
            Recommended Plan: Swing Sniper Pro · Use code VINTUSH20 for 20% off
          </p>
        </div>
      </div>
    </div>
  );
};
