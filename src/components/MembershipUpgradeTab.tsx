import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import {
  AcademyCohort,
  KycConsentRecord,
  MembershipPlan,
  PerspectiveMode,
} from '../types/portal';
import { formatWholeInr } from '../utils/formatters';

interface MembershipUpgradeTabProps {
  perspective: PerspectiveMode;
  plans: MembershipPlan[];
  cohorts: AcademyCohort[];
  kyc: KycConsentRecord;
  onSimulateActivation: (planName: string, perspectiveTarget?: PerspectiveMode) => void;
}

export const MembershipUpgradeTab: React.FC<MembershipUpgradeTabProps> = ({
  perspective,
  plans,
  cohorts,
  kyc,
  onSimulateActivation,
}) => {
  const [subTab, setSubTab] = useState<'plans' | 'academy'>('plans');
  const [couponInput, setCouponInput] = useState('VINTUSH20');
  const [appliedCoupon, setAppliedCoupon] = useState<'VINTUSH20' | null>('VINTUSH20');
  const [couponError, setCouponError] = useState('');
  const [checkoutItem, setCheckoutItem] = useState<{
    name: string;
    priceInr: number;
    targetPerspective?: PerspectiveMode;
  } | null>(null);
  const [kycDrawerOpen, setKycDrawerOpen] = useState(false);

  const discountRate = appliedCoupon === 'VINTUSH20' ? 0.2 : 0;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'VINTUSH20') {
      setAppliedCoupon('VINTUSH20');
      setCouponError('');
    } else if (!code) {
      setAppliedCoupon(null);
      setCouponError('');
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid code for demo. Try VINTUSH20 for 20% off.');
    }
  };

  const handleClearCoupon = () => {
    setCouponInput('');
    setAppliedCoupon(null);
    setCouponError('');
  };

  const activePassLabel =
    perspective === 'elite_pro'
      ? 'Elite Pro Institutional Pass Active'
      : perspective === 'bo_beast_vip'
        ? 'BO Beast VIP Mandate Active'
        : 'Free Teaser Account (Upgrade Recommended)';

  return (
    <div className="bg-[#fafafa]">
      <div className="mx-auto max-w-[1280px] space-y-10 px-5 py-12 sm:px-8 lg:px-10">
        {/* Spacious Active Membership Hero Banner */}
        <section className="overflow-hidden rounded-[24px] border border-[#27272e] bg-[#0d0d11] p-7 text-white shadow-xl sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f59e0b] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#09090b]">
                <Sparkles className="h-3 w-3" />
                {activePassLabel}
              </span>
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Private-Wealth Research Memberships &amp; Cohorts
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
                Choose an institutional equity strategy mandate or full-desk pass.
                Includes verified digital KYC, suitability profiling, and SEBI Reg. 25
                consent logging.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setKycDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#27272e] bg-[#16161b] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#f59e0b]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#16a34a]" />
                  Inspect Digital KYC &amp; E-Sign Status
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src="/images/wealth-boardroom.jpg"
                alt="Private banking executive boardroom"
                className="h-44 w-full rounded-2xl border border-[#27272e] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Sub-Tabs + Working VINTUSH20 Coupon Bar */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[#e4e4e7] bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSubTab('plans')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                subTab === 'plans'
                  ? 'bg-[#09090b] text-white'
                  : 'border border-[#e4e4e7] bg-[#fafafa] text-[#27272a]'
              }`}
            >
              Research Plans ({plans.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('academy')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                subTab === 'academy'
                  ? 'bg-[#09090b] text-white'
                  : 'border border-[#e4e4e7] bg-[#fafafa] text-[#27272a]'
              }`}
            >
              Academy Cohort ({cohorts.length})
            </button>
          </div>

          <form
            onSubmit={handleApplyCoupon}
            className="flex flex-wrap items-center gap-3"
          >
            <div className="relative flex items-center">
              <Tag className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#52525b]" />
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon code (try VINTUSH20)"
                aria-label="Coupon code"
                className="w-52 rounded-full border border-[#e4e4e7] bg-[#fafafa] py-2 pl-9 pr-3 text-xs font-semibold uppercase text-[#09090b] focus:border-[#09090b] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#09090b] px-5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
            >
              Apply
            </button>
            {appliedCoupon && (
              <>
                <span className="rounded-full bg-[#f0fdf4] px-3.5 py-1.5 text-xs font-semibold text-[#16a34a]">
                  20% OFF Applied
                </span>
                <button
                  type="button"
                  onClick={handleClearCoupon}
                  className="rounded-full border border-[#e4e4e7] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#52525b] hover:text-[#09090b]"
                >
                  Clear
                </button>
              </>
            )}
            {couponError && (
              <span className="text-xs font-medium text-[#dc2626]">{couponError}</span>
            )}
          </form>
        </div>

        {/* Plans or Academy Cohorts Grid (Spacious 2x2 or 4-col) */}
        {subTab === 'plans' ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => {
              const discounted = Math.round(plan.priceInr * (1 - discountRate));
              const savings = plan.priceInr - discounted;
              const isFeat = Boolean(plan.featured);
              const targetPersp: PerspectiveMode =
                plan.id === 'plan-bo-beast' ? 'bo_beast_vip' : 'elite_pro';

              return (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-[20px] border p-7 shadow-sm transition ${
                    isFeat
                      ? 'border-[#f59e0b] bg-[#0d0d11] text-white shadow-xl'
                      : 'border-[#e4e4e7] bg-white text-[#09090b]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-bold">{plan.name}</h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isFeat
                            ? 'bg-[#f59e0b] text-[#09090b]'
                            : 'bg-[#f4f4f5] text-[#27272a]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 text-xs leading-relaxed ${
                        isFeat ? 'text-zinc-400' : 'text-[#52525b]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div className="mt-6">
                      <div className="flex items-baseline gap-2">
                        {appliedCoupon && (
                          <span
                            className={`text-sm font-medium line-through ${
                              isFeat ? 'text-zinc-500' : 'text-[#52525b]'
                            }`}
                          >
                            ₹{formatWholeInr(plan.priceInr)}
                          </span>
                        )}
                        <span className="text-2xl font-bold tracking-tight">
                          ₹{formatWholeInr(discounted)}
                        </span>
                        <span
                          className={`text-xs ${
                            isFeat ? 'text-zinc-400' : 'text-[#52525b]'
                          }`}
                        >
                          / yr
                        </span>
                      </div>
                      {appliedCoupon && (
                        <p
                          className={`mt-1 text-[11px] font-semibold ${
                            isFeat ? 'text-[#f59e0b]' : 'text-[#16a34a]'
                          }`}
                        >
                          Saving ₹{formatWholeInr(savings)} with VINTUSH20
                        </p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3 text-xs">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isFeat ? 'text-[#f59e0b]' : 'text-[#16a34a]'
                            }`}
                          />
                          <span className={isFeat ? 'text-zinc-200' : 'text-[#27272a]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setCheckoutItem({
                        name: `${plan.name} Annual Membership`,
                        priceInr: plan.priceInr,
                        targetPerspective: targetPersp,
                      })
                    }
                    className={`mt-8 w-full rounded-full py-3 text-xs font-semibold transition ${
                      isFeat
                        ? 'bg-[#f59e0b] text-[#09090b] hover:bg-amber-400'
                        : 'border border-[#e4e4e7] bg-[#fafafa] text-[#09090b] hover:border-[#09090b] hover:bg-white'
                    }`}
                  >
                    Activate Plan
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {cohorts.map((cohort) => {
              const discounted = Math.round(cohort.priceInr * (1 - discountRate));
              return (
                <article
                  key={cohort.id}
                  className="flex flex-col justify-between rounded-[20px] border border-[#e4e4e7] bg-white p-7 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#09090b] px-3 py-1 text-[10px] font-semibold text-[#f59e0b]">
                        {cohort.badge}
                      </span>
                      <span className="text-xs font-semibold text-[#d97706]">
                        {cohort.seatsLeft} seats left
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-[#09090b]">
                      {cohort.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#52525b]">{cohort.schedule}</p>

                    <div className="mt-5 flex items-baseline gap-2">
                      {appliedCoupon && (
                        <span className="text-sm font-medium text-[#52525b] line-through">
                          ₹{formatWholeInr(cohort.priceInr)}
                        </span>
                      )}
                      <span className="text-2xl font-bold text-[#09090b]">
                        ₹{formatWholeInr(discounted)}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-xs text-[#27272a]">
                      {cohort.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16a34a]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setCheckoutItem({
                        name: cohort.name,
                        priceInr: cohort.priceInr,
                      })
                    }
                    className="mt-8 w-full rounded-full bg-[#09090b] py-3 text-xs font-semibold text-white transition hover:bg-zinc-800"
                  >
                    Reserve Cohort Seat (Preview)
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {/* Spacious Digital KYC & E-Sign Consent Record */}
        <div className="rounded-2xl border border-[#e4e4e7] bg-white p-7 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-[#09090b]">
                Digital KYC &amp; E-Sign Consent Record
              </h3>
              <p className="mt-1 text-xs text-[#52525b]">
                Mandatory onboarding checks verified prior to advisory call distribution.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setKycDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-[#fafafa] px-5 py-2 text-xs font-semibold text-[#09090b] transition hover:border-[#09090b]"
            >
              Open Full Consent Drawer
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['PAN & CKYC', `${kyc.ckycStatus} (${kyc.panMasked})`],
              ['Risk Profile', kyc.riskProfile],
              ['Agreement E-Sign', kyc.agreementTimestamp],
              ['Consent Hash', kyc.consentHash],
            ].map(([label, val]) => (
              <div
                key={label}
                className="rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-4"
              >
                <p className="text-[10px] font-semibold uppercase text-[#52525b]">
                  {label}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#09090b]">{val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sample Checkout Preview Modal (Test Mode - No Real Payment) */}
      {checkoutItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-[22px] border border-[#e4e4e7] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fffbeb] px-2.5 py-0.5 text-[10px] font-semibold text-[#d97706]">
                  Test Mode - No Real Payment
                </span>
                <h3
                  id="checkout-modal-title"
                  className="mt-1.5 text-lg font-semibold text-[#09090b]"
                >
                  Sample Checkout Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutItem(null)}
                aria-label="Close checkout preview"
                className="rounded-full p-1.5 text-[#52525b] hover:bg-[#f4f4f5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(() => {
              const base = checkoutItem.priceInr;
              const discAmt = Math.round(base * discountRate);
              const net = base - discAmt;
              const gst = Math.round(net * 0.18);
              const total = net + gst;

              return (
                <div className="mt-4 space-y-4 text-xs">
                  <div className="space-y-2.5 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-4">
                    <div className="flex justify-between">
                      <span className="text-[#52525b]">Selected Plan</span>
                      <span className="font-semibold text-[#09090b]">
                        {checkoutItem.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#52525b]">Base Price</span>
                      <span className="font-semibold text-[#09090b]">
                        ₹{formatWholeInr(base)}
                      </span>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between text-[#16a34a]">
                        <span>Coupon (VINTUSH20 - 20% Off)</span>
                        <span className="font-semibold">
                          -₹{formatWholeInr(discAmt)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-[#52525b]">Estimated GST (18%)</span>
                      <span className="font-semibold text-[#09090b]">
                        ₹{formatWholeInr(gst)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#e4e4e7] pt-2.5 text-sm font-bold text-[#09090b]">
                      <span>Total Payable (Simulated)</span>
                      <span>₹{formatWholeInr(total)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSimulateActivation(
                        checkoutItem.name,
                        checkoutItem.targetPerspective
                      );
                      setCheckoutItem(null);
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#09090b] px-5 py-3 text-xs font-semibold text-white transition hover:bg-zinc-800"
                  >
                    <CreditCard className="h-4 w-4" />
                    Simulate Activation (Test Mode)
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Digital KYC / E-Sign Consent Drawer */}
      {kycDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kyc-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
        >
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between gap-3 border-b border-[#e4e4e7] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[10px] font-semibold text-[#16a34a]">
                    <CheckCircle2 className="h-3 w-3" />
                    SEBI Reg. 25 Verified
                  </span>
                  <h3
                    id="kyc-drawer-title"
                    className="mt-1 text-lg font-semibold text-[#09090b]"
                  >
                    Digital KYC &amp; E-Sign Status
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setKycDrawerOpen(false)}
                  aria-label="Close KYC drawer"
                  className="rounded-full p-1.5 text-[#52525b] hover:bg-[#f4f4f5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                {[
                  ['Client Mandate', kyc.clientName],
                  ['PAN & CKYC Status', `${kyc.ckycStatus} (${kyc.panMasked})`],
                  ['Suitability & Risk Profile', kyc.riskProfile],
                  ['MITC & Advisory E-Sign', kyc.agreementTimestamp],
                  ['Immutable Consent Hash', kyc.consentHash],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-3.5"
                  >
                    <p className="text-[10px] font-semibold uppercase text-[#52525b]">
                      {label}
                    </p>
                    <p className="mt-1 font-semibold text-[#09090b]">{val}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setKycDrawerOpen(false)}
              className="mt-4 w-full rounded-full bg-[#09090b] py-2.5 text-xs font-semibold text-white"
            >
              Close Consent Drawer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
