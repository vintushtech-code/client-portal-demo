import React, { useMemo, useState } from 'react';
import {
  Ban,
  Eye,
  FileText,
  Lock,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DocumentAccessLog,
  DossierCategory,
  PerspectiveMode,
  ResearchDossier,
} from '../types/portal';
import { BlurGateOverlay } from './BlurGateOverlay';

interface ResearchVaultTabProps {
  perspective: PerspectiveMode;
  dossiers: ResearchDossier[];
  accessLogs: DocumentAccessLog[];
  onLogDossierView: (dossier: ResearchDossier) => void;
  onSwitchPerspective: (mode: PerspectiveMode) => void;
  onViewPlans: () => void;
}

const CATEGORIES: (DossierCategory | 'ALL')[] = [
  'ALL',
  'Sector Deep-Dives',
  'Quarterly Models',
  'Special Situations',
];

export const ResearchVaultTab: React.FC<ResearchVaultTabProps> = ({
  perspective,
  dossiers,
  accessLogs,
  onLogDossierView,
  onSwitchPerspective,
  onViewPlans,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<DossierCategory | 'ALL'>(
    'ALL'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDossier, setActiveDossier] = useState<ResearchDossier | null>(null);
  const [drmNoticeToast, setDrmNoticeToast] = useState(false);

  const filteredDossiers = useMemo(() => {
    return dossiers.filter((d) => {
      if (selectedCategory !== 'ALL' && d.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        if (
          !d.title.toLowerCase().includes(q) &&
          !d.summary.toLowerCase().includes(q) &&
          !d.docCode.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [dossiers, selectedCategory, searchQuery]);

  if (perspective === 'free_teaser') {
    return (
      <BlurGateOverlay
        sectionName="Confidential Research Vault"
        onViewPlans={onViewPlans}
        onSwitchPerspective={onSwitchPerspective}
      />
    );
  }

  const handleOpenDossier = (dossier: ResearchDossier) => {
    onLogDossierView(dossier);
    setActiveDossier(dossier);
  };

  return (
    <div className="bg-[#fafafa]">
      {/* Obsidian Vault Header */}
      <section className="border-b border-[#27272e] bg-[#0d0d11] px-4 py-6 text-white sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#f59e0b]">
              Anti-Piracy Protected Dossier Library
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Confidential Research Vault
            </h1>
            <p className="mt-0.5 text-xs text-zinc-400">
              View-only institutional valuation notes with dynamic user watermarks and live
              DocumentAccessLog audit trails.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dc2626]/40 bg-[#dc2626]/15 px-3.5 py-1.5 text-xs font-semibold text-red-300">
            <Ban className="h-3.5 w-3.5" />
            Direct PDF Download Disabled
          </span>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-7 sm:px-6 lg:px-10">
        {/* Approved DRM Disclosure Notice */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e4e4e7] bg-white px-5 py-3.5 text-xs text-[#27272a] shadow-sm">
          <div className="flex items-start gap-2.5 sm:items-center">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#09090b] sm:mt-0" />
            <p>
              Uses individualized watermarks, access controls and audit logs to deter and
              trace unauthorized sharing. No technical control can prevent every form of
              capture or redistribution.
            </p>
          </div>
          <span className="rounded-full bg-[#f4f4f5] px-3 py-1 text-[11px] font-semibold text-[#09090b]">
            Preview Mode Active
          </span>
        </div>

        {/* Category & Search Toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#e4e4e7] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#09090b] text-white'
                      : 'border border-[#e4e4e7] bg-[#fafafa] text-[#27272a] hover:border-[#09090b]'
                  }`}
                >
                  {cat === 'ALL' ? 'All Dossiers' : cat}
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525b]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dossiers or code..."
              aria-label="Search research dossiers"
              className="w-full rounded-full border border-[#e4e4e7] bg-[#fafafa] py-1.5 pl-8 pr-3 text-xs text-[#09090b] placeholder:text-[#52525b] focus:border-[#09090b] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Confidential Dossier Card Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredDossiers.map((doc) => {
            const isVipDoc = doc.accessType === 'Client-Assigned VIP';
            return (
              <article
                key={doc.id}
                className="group overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white shadow-sm transition hover:border-zinc-400"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={doc.coverImage}
                    alt={doc.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-[#09090b]/25 to-transparent" />
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                        isVipDoc
                          ? 'bg-[#f59e0b] text-[#09090b]'
                          : 'bg-white/95 text-[#09090b]'
                      }`}
                    >
                      {doc.accessType}
                    </span>
                    <span className="rounded-full bg-[#09090b]/80 px-2.5 py-1 text-[10px] font-medium text-zinc-200 backdrop-blur-sm">
                      {doc.docCode}
                    </span>
                  </div>
                  <p className="absolute bottom-3 left-4 text-[11px] font-medium text-zinc-200">
                    {doc.category} · {doc.pages} Pages · {doc.publishedAt}
                  </p>
                </div>

                <div className="space-y-3 p-5">
                  <div>
                    <h2 className="text-base font-semibold text-[#09090b]">
                      {doc.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#52525b]">
                      {doc.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e4e7] pt-3">
                    <span className="text-[11px] font-medium text-[#52525b]">
                      {doc.analystDesk}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenDossier(doc)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Dossier (Watermarked)
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Live Access Audit Log (DocumentAccessLog) */}
        <div className="rounded-2xl border border-[#e4e4e7] bg-white p-5 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#09090b]">
                Live DocumentAccessLog (Simulated Audit Trail)
              </h3>
              <p className="text-xs text-[#52525b]">
                Every dossier open records viewer identity, timestamp, and individualized
                watermark hash.
              </p>
            </div>
            <span className="rounded-full bg-[#f0fdf4] px-3 py-1 text-[11px] font-semibold text-[#16a34a]">
              {accessLogs.length} Audit Event{accessLogs.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="space-y-2">
            {accessLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e4e4e7] bg-[#fafafa] px-4 py-2.5 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <FileText className="h-3.5 w-3.5 text-[#09090b]" />
                  <span className="font-semibold text-[#09090b]">{log.docCode}</span>
                  <span className="text-[#27272a]">{log.title}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#52525b]">
                  <span>Viewer: {log.viewer}</span>
                  <span>{log.timestamp}</span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-[#09090b]">
                    Hash: {log.watermarkHash}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* View-Only 2-Page Sample Valuation Modal */}
      {activeDossier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-modal-title"
          onContextMenu={(e) => {
            e.preventDefault();
            setDrmNoticeToast(true);
            window.setTimeout(() => setDrmNoticeToast(false), 3000);
          }}
          className="drm-protected fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[22px] border border-[#e4e4e7] bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] bg-[#0d0d11] px-6 py-4 text-white">
              <div>
                <h3 id="dossier-modal-title" className="text-base font-semibold text-white">
                  {activeDossier.title} (2-Page Sample Preview)
                </h3>
                <p className="text-[11px] text-zinc-400">
                  {activeDossier.docCode} · Right-Click, Copy &amp; Print Disabled ·
                  Dynamic Watermark Active
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#dc2626]/20 px-3 py-1 text-[11px] font-semibold text-red-300">
                  <Lock className="h-3 w-3" />
                  Download Disabled
                </span>
                <button
                  type="button"
                  onClick={() => setActiveDossier(null)}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#09090b]"
                >
                  Close
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {drmNoticeToast && (
              <div className="bg-[#dc2626] px-6 py-2 text-center text-xs font-semibold text-white">
                Context menu &amp; direct export disabled in View-Only Dossier Preview Mode.
              </div>
            )}

            {/* 2-Page Valuation Sheets with Diagonal Watermark Overlay */}
            <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto bg-[#f4f4f5] p-6 md:grid-cols-2">
              {/* Page 1 */}
              <div className="relative overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-sm">
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-around overflow-hidden opacity-[0.16]">
                  {[0, 1, 2].map((idx) => (
                    <p
                      key={idx}
                      className="-rotate-12 whitespace-nowrap text-center text-sm font-bold tracking-wide text-[#dc2626]"
                    >
                      Demo Prospect | vintushtech.com | Preview Mode
                    </p>
                  ))}
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#52525b]">
                  Page 1 of 2 · Executive Summary
                </p>
                <h4 className="mt-1 text-base font-bold text-[#09090b]">
                  {activeDossier.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#52525b]">
                  {activeDossier.summary}
                </p>

                <div className="mt-4 space-y-2.5">
                  {activeDossier.page1Highlights.map((hl) => (
                    <div
                      key={hl}
                      className="rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-3 text-xs leading-relaxed text-[#27272a]"
                    >
                      {hl}
                    </div>
                  ))}
                </div>
              </div>

              {/* Page 2 */}
              <div className="relative overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white p-6 shadow-sm">
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-around overflow-hidden opacity-[0.16]">
                  {[0, 1, 2].map((idx) => (
                    <p
                      key={idx}
                      className="-rotate-12 whitespace-nowrap text-center text-sm font-bold tracking-wide text-[#dc2626]"
                    >
                      Demo Prospect | vintushtech.com | Preview Mode
                    </p>
                  ))}
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#52525b]">
                  Page 2 of 2 · Valuation Matrix
                </p>
                <h4 className="mt-1 text-base font-bold text-[#09090b]">
                  Institutional Coverage &amp; Fair Value Summary
                </h4>

                <div className="mt-4 space-y-2.5">
                  {activeDossier.page2Metrics.map((m) => (
                    <div
                      key={m.company}
                      className="rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-[#09090b]">
                        <span>{m.company}</span>
                        <span className="text-[#16a34a]">Fair Value: {m.fairValue}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-4 text-[11px] text-[#52525b]">
                        <span>CMP: {m.cmp}</span>
                        <span>RoE: {m.roe}</span>
                        <span>P/E: {m.peMultiple}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 rounded-xl bg-[#f4f4f5] p-3 text-[11px] leading-relaxed text-[#52525b]">
                  {activeDossier.page2Note}
                </p>
              </div>
            </div>

            {/* Audit Trail Footer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e4e7] bg-[#0d0d11] px-6 py-3 text-[11px] text-zinc-300">
              <span>
                DocumentAccessLog: Viewer Demo Prospect · {activeDossier.docCode} ·
                Individualized Watermark Stamped
              </span>
              <span className="rounded-full bg-[#16a34a] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                Logged to Audit Trail
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
