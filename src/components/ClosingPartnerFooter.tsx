import React, { useState } from 'react';
import { Calendar, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { PortalTab } from '../types/portal';

interface ClosingPartnerFooterProps {
  onSelectTab: (tab: PortalTab) => void;
}

export const ClosingPartnerFooter: React.FC<ClosingPartnerFooterProps> = ({
  onSelectTab,
}) => {
  const [complianceModal, setComplianceModal] = useState<string | null>(null);

  const demoRoutes: { id: PortalTab; href: string; label: string }[] = [
    { id: 'market', href: '#market', label: 'Market Overview' },
    { id: 'calls', href: '#calls', label: 'Premium Calls' },
    { id: 'vault', href: '#vault', label: 'Research Vault' },
    { id: 'upgrade', href: '#upgrade', label: 'Membership & Upgrade' },
  ];

  return (
    <footer className="mt-14 border-t border-[#e4e4e7] bg-white">
      {/* Spacious vintushtech End-of-Page Showcase + Real Logo + Demo URLs + Disclaimer */}
      <section className="bg-[#09090b] px-5 py-14 text-white sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px] space-y-10">
          {/* Main Partner & Booking Card */}
          <div className="flex flex-col justify-between gap-8 rounded-[24px] border border-[#27272e] bg-[#111116] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/vintushtech-logo.png"
                  alt="vintushtech logo"
                  className="h-11 w-11 rounded-full border border-[#27272e] bg-white object-contain p-0.5"
                />
                <div>
                  <p className="text-base font-bold tracking-tight text-white">
                    vintushtech
                  </p>
                  <p className="text-xs text-zinc-400">
                    Technology &amp; Software-Engineering Partner to KP RegTech
                  </p>
                </div>
              </div>

              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Want a Custom Client Portal Like This for Your RA or IA Practice?
              </h2>

              <p className="text-xs leading-relaxed text-zinc-300">
                Ready-to-Use SaaS or Done-for-You Custom Portal - Client-owned deliverables
                (per agreement). In production, sections, calls, PDFs, VIP overrides, and
                announcements are managed from the vintushtech Admin Portal.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="https://vintushtech.com/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-6 py-3 text-xs font-semibold text-[#09090b] transition hover:bg-amber-400"
              >
                <Calendar className="h-4 w-4" />
                Booking Details &amp; Free 30-Min Consultation
              </a>
              <a
                href="https://vintushtech.com/services/sebi-compliance-software-development/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#27272e] bg-[#16161b] px-6 py-3 text-xs font-semibold text-white transition hover:border-zinc-500"
              >
                Explore Client Portal Scope
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Clean Footer Columns: Demo Portal URLs + Regulatory Links + Sample Disclaimer */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#27272e] pt-10 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-[#f59e0b]" />
                <span>Interactive Sample Disclaimer</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                Disclaimer: This application is an illustrative client portal sample demo
                by vintushtech using static mock market data only. It does not constitute
                investment advice, live trade execution, or a regulatory certification.
              </p>
            </div>

            <div className="space-y-3 md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Client Portal Demo URLs
              </p>
              <ul className="grid grid-cols-2 gap-2.5 text-xs">
                {demoRoutes.map((route) => (
                  <li key={route.id}>
                    <a
                      href={route.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectTab(route.id);
                      }}
                      className="text-zinc-300 transition hover:text-[#f59e0b]"
                    >
                      {route.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Regulatory &amp; Audit
              </p>
              <ul className="space-y-2 text-xs">
                {['Investor Charter', 'SCORES Portal', 'SMART ODR'].map((linkLabel) => (
                  <li key={linkLabel}>
                    <button
                      type="button"
                      onClick={() => setComplianceModal(linkLabel)}
                      className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-[#f59e0b]"
                    >
                      {linkLabel}
                      <ExternalLink className="h-3 w-3 text-zinc-500" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#27272e] pt-6 text-[11px] text-zinc-500">
            <span>
              SEBI Reg. 25 Audit Trail Simulation · Built by vintushtech (vintushtech.com)
            </span>
            <span>Static Client-Side Demo · Zero Real Client PII</span>
          </div>
        </div>
      </section>

      {/* Compliance Reference Demo Modal */}
      {complianceModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#09090b]">
                {complianceModal} (Demo Link)
              </h3>
              <button
                type="button"
                onClick={() => setComplianceModal(null)}
                aria-label="Close compliance modal"
                className="rounded-full p-1 text-[#52525b] hover:bg-[#f4f4f5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#52525b]">
              In a live client deployment, this links directly to the registered entity&apos;s{' '}
              {complianceModal} disclosure and grievance redressal workflow in alignment
              with SEBI guidelines.
            </p>
            <button
              type="button"
              onClick={() => setComplianceModal(null)}
              className="mt-4 w-full rounded-full bg-[#09090b] py-2 text-xs font-semibold text-white"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
