import React, { useEffect, useState } from 'react';
import { BellRing, CheckCircle2, X } from 'lucide-react';
import { ClosingPartnerFooter } from './components/ClosingPartnerFooter';
import { MarketOverviewTab } from './components/MarketOverviewTab';
import { MembershipUpgradeTab } from './components/MembershipUpgradeTab';
import { PortalHeader } from './components/PortalHeader';
import { PremiumCallsTab } from './components/PremiumCallsTab';
import { ResearchVaultTab } from './components/ResearchVaultTab';
import {
  ACADEMY_COHORTS,
  INITIAL_EQUITY_CALLS,
  INITIAL_INDICES,
  INITIAL_KYC_RECORD,
  INITIAL_TICKER_ITEMS,
  MEMBERSHIP_PLANS,
  RESEARCH_DOSSIERS,
} from './data/mockPortalData';
import {
  CallTier,
  DocumentAccessLog,
  EquityCall,
  MarketIndex,
  PerspectiveMode,
  PortalTab,
  PriceAlert,
  ResearchDossier,
  TickerItem,
} from './types/portal';
import { formatInr } from './utils/formatters';

const ALERTS_STORAGE_KEY = 'vintushtech_demo_price_alerts';

function parseTabFromHash(): PortalTab {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'calls' || hash === 'vault' || hash === 'upgrade' || hash === 'market') {
    return hash;
  }
  return 'market';
}

function loadSessionAlerts(): PriceAlert[] {
  try {
    const raw = window.sessionStorage.getItem(ALERTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PortalTab>(parseTabFromHash);
  const [perspective, setPerspective] = useState<PerspectiveMode>('elite_pro');
  const [tickerPaused, setTickerPaused] = useState(false);

  const [indices, setIndices] = useState<MarketIndex[]>(INITIAL_INDICES);
  const [tickerItems, setTickerItems] = useState<TickerItem[]>(INITIAL_TICKER_ITEMS);
  const [selectedTierFilter, setSelectedTierFilter] = useState<CallTier | 'ALL'>('ALL');
  const [alerts, setAlerts] = useState<PriceAlert[]>(loadSessionAlerts);
  const [toastMessage, setToastMessage] = useState<{
    title: string;
    detail: string;
  } | null>(null);

  const [accessLogs, setAccessLogs] = useState<DocumentAccessLog[]>([
    {
      id: 'log-seed-1',
      timestamp: '22 Dec 2026, 12:54:10 IST',
      viewer: 'Demo Prospect',
      docCode: 'DOC-2026-041',
      title: 'Q4 Defense & Aerospace Institutional Dossier',
      watermarkHash: 'VT-98A4',
    },
  ]);

  // Sync URL hash
  useEffect(() => {
    const onHashChange = () => setActiveTab(parseTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = (tab: PortalTab) => {
    setActiveTab(tab);
    window.location.hash = tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Persist sessionStorage alerts
  useEffect(() => {
    try {
      window.sessionStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(alerts));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [alerts]);

  // Micro-tick simulator every 3s (±0.15%)
  useEffect(() => {
    if (tickerPaused) return;
    const timer = window.setInterval(() => {
      setIndices((prev) =>
        prev.map((idx) => {
          const factor = (Math.random() - 0.48) * 0.003;
          const nextPrice = Number((idx.price * (1 + factor)).toFixed(2));
          const delta = Number((nextPrice - idx.price).toFixed(2));
          const nextChange = Number((idx.change + delta).toFixed(2));
          const nextPct = Number((idx.changePct + factor * 100).toFixed(2));
          return { ...idx, price: nextPrice, change: nextChange, changePct: nextPct };
        })
      );

      setTickerItems((prev) =>
        prev.map((item) => {
          const factor = (Math.random() - 0.48) * 0.003;
          const nextPrice = Number((item.price * (1 + factor)).toFixed(2));
          const nextPct = Number((item.changePct + factor * 100).toFixed(2));
          return { ...item, price: nextPrice, changePct: nextPct };
        })
      );
    }, 3000);

    return () => window.clearInterval(timer);
  }, [tickerPaused]);

  const showToast = (title: string, detail: string) => {
    setToastMessage({ title, detail });
    window.setTimeout(() => {
      setToastMessage((current) =>
        current?.title === title && current?.detail === detail ? null : current
      );
    }, 5000);
  };

  const handleExploreCalls = (tier?: CallTier) => {
    setSelectedTierFilter(tier ?? 'ALL');
    handleSelectTab('calls');
  };

  const handleSaveAlert = (
    call: EquityCall,
    alertType: 'TARGET' | 'STOP_LOSS',
    price: number
  ) => {
    const newAlert: PriceAlert = {
      id: `alert-${Date.now()}`,
      callId: call.id,
      symbol: call.symbol,
      alertType,
      triggerPrice: price,
      createdAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      triggered: false,
    };
    setAlerts((prev) => [newAlert, ...prev.filter((a) => a.callId !== call.id)]);
    showToast(
      `Price Alert Saved (${call.symbol})`,
      `${alertType === 'TARGET' ? 'Target' : 'Hard SL'} trigger at ₹${formatInr(price)} stored in sessionStorage.`
    );
  };

  const handleSimulateAlertTrigger = (symbol: string, price: number) => {
    showToast(
      `Target Achieved / Alert Triggered: ${symbol}`,
      `${symbol} crossed ₹${formatInr(price)} in simulated live feed.`
    );
  };

  const handleLogDossierView = (dossier: ResearchDossier) => {
    const now = new Date();
    const stamp = `${now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })}, ${now.toLocaleTimeString('en-IN', { hour12: false })} IST`;
    const hash = `VT-${Math.random().toString(16).slice(2, 6).toUpperCase()}`;

    setAccessLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: stamp,
        viewer: 'Demo Prospect',
        docCode: dossier.docCode,
        title: dossier.title,
        watermarkHash: hash,
      },
      ...prev.slice(0, 6),
    ]);
  };

  const handleSimulateActivation = (
    planName: string,
    perspectiveTarget?: PerspectiveMode
  ) => {
    if (perspectiveTarget) {
      setPerspective(perspectiveTarget);
    }
    showToast(
      'Test Activation Simulated',
      `${planName} activated in Demo Test Mode (no real payment processed).`
    );
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#fafafa] text-[#27272a]">
      <PortalHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        perspective={perspective}
        onChangePerspective={(mode) => {
          setPerspective(mode);
          showToast(
            'Perspective Switched',
            mode === 'elite_pro'
              ? 'Viewing as Elite Pro Client (all tabs and call tiers unlocked).'
              : mode === 'bo_beast_vip'
                ? 'Viewing as BO Beast VIP (strict tier isolation active).'
                : 'Viewing as Free Teaser User (masked symbols and blur gate active).'
          );
        }}
        alertCount={alerts.length}
        onOpenAlertsInfo={() => {
          if (alerts.length === 0) {
            showToast(
              'No Session Alerts Yet',
              'Open Premium Calls and click Set Alert on any equity card.'
            );
          } else {
            const latest = alerts[0];
            showToast(
              `${alerts.length} Active Session Alert${alerts.length > 1 ? 's' : ''}`,
              `Latest: ${latest.symbol} at ₹${formatInr(latest.triggerPrice)} (${latest.alertType}).`
            );
          }
        }}
      />

      <main className="flex-1">
        {activeTab === 'market' && (
          <MarketOverviewTab
            perspective={perspective}
            indices={indices}
            tickerItems={tickerItems}
            tickerPaused={tickerPaused}
            onToggleTicker={() => setTickerPaused((p) => !p)}
            calls={INITIAL_EQUITY_CALLS}
            kyc={INITIAL_KYC_RECORD}
            onNavigateTab={handleSelectTab}
            onExploreCalls={handleExploreCalls}
          />
        )}

        {activeTab === 'calls' && (
          <PremiumCallsTab
            perspective={perspective}
            calls={INITIAL_EQUITY_CALLS}
            selectedTierFilter={selectedTierFilter}
            onChangeTierFilter={setSelectedTierFilter}
            alerts={alerts}
            onSaveAlert={handleSaveAlert}
            onSimulateAlertTrigger={handleSimulateAlertTrigger}
            onSwitchPerspective={setPerspective}
            onViewPlans={() => handleSelectTab('upgrade')}
          />
        )}

        {activeTab === 'vault' && (
          <ResearchVaultTab
            perspective={perspective}
            dossiers={RESEARCH_DOSSIERS}
            accessLogs={accessLogs}
            onLogDossierView={handleLogDossierView}
            onSwitchPerspective={setPerspective}
            onViewPlans={() => handleSelectTab('upgrade')}
          />
        )}

        {activeTab === 'upgrade' && (
          <MembershipUpgradeTab
            perspective={perspective}
            plans={MEMBERSHIP_PLANS}
            cohorts={ACADEMY_COHORTS}
            kyc={INITIAL_KYC_RECORD}
            onSimulateActivation={handleSimulateActivation}
          />
        )}
      </main>

      {/* Live Simulated Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-[#27272e] bg-[#0d0d11] p-4 text-white shadow-2xl"
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#16a34a] text-white">
            {toastMessage.title.includes('Target') ? (
              <BellRing className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
          </span>
          <div className="flex-1 text-xs">
            <p className="font-semibold text-white">{toastMessage.title}</p>
            <p className="mt-0.5 text-zinc-400">{toastMessage.detail}</p>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Close notification"
            className="rounded-full p-1 text-zinc-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <ClosingPartnerFooter onSelectTab={handleSelectTab} />
    </div>
  );
};

export default App;
