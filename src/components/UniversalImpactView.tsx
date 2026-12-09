import { useState } from 'react';
import {
  CalendarCheck,
  Droplet,
  PiggyBank,
  Recycle,
  Sun,
  Tractor,
  Wheat,
} from 'lucide-react';
import {
  INTERVENTION_OUTCOMES,
  SECTOR_IMPACT_ITEMS,
  STAKEHOLDERS,
  SpecimenKey,
  StakeholderKey,
} from '../data/cropData';
import { CropImage } from './CropImage';

interface UniversalImpactViewProps {
  onInspectSpecimen: (specimenKey: SpecimenKey) => void;
}

const STAKEHOLDER_TABS: { key: StakeholderKey; label: string }[] = [
  { key: 'farmers', label: 'Farmers & Growers' },
  { key: 'researchers', label: 'Researchers' },
  { key: 'policy', label: 'Food Security & Policy' },
];

export function UniversalImpactView({ onInspectSpecimen }: UniversalImpactViewProps) {
  const [stakeholderKey, setStakeholderKey] = useState<StakeholderKey>('farmers');
  const stakeholder = STAKEHOLDERS[stakeholderKey];

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
      {/* Top 4 Impact KPI Cards */}
      <section
        aria-label="Universal Impact KPIs"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
      >
        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Yield Loss Prevented
            </span>
            <Tractor className="w-[18px] h-[18px] text-light-secondary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-secondary tabular-nums">
              18.4%
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Average harvest preserved via early stress alerts
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Input &amp; Water Savings
            </span>
            <Droplet className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-primary tabular-nums">
              27.0%
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Spot-treatment vs. blanket chemical spraying
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Deployment Cost Cut
            </span>
            <PiggyBank className="w-[18px] h-[18px] text-light-tertiary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              62%
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Standard RGB cameras, zero anomaly labeling cost
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Early Action Window
            </span>
            <CalendarCheck
              className="w-[18px] h-[18px] text-light-on-surface-variant"
              aria-hidden="true"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              4–7 Days
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Advance lead time before irreversible damage
            </p>
          </div>
        </article>
      </section>

      {/* Interactive Audience Impact Perspective */}
      <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Impact Across Every Stakeholder
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Switch perspectives to see how CropLens VAE creates measurable value for growers,
              researchers, and food systems.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Stakeholder perspective"
            className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant"
          >
            {STAKEHOLDER_TABS.map((tab) => {
              const active = stakeholderKey === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setStakeholderKey(tab.key)}
                  className={`px-gutter-sm py-gutter-xs rounded font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                      : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">Primary Value</span>
            <h3 className="font-title text-title-md text-light-on-surface">{stakeholder.title}</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              {stakeholder.desc}
            </p>
          </div>
          <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-secondary">Measured Outcome</span>
            <h3 className="font-title text-title-md text-light-on-surface">
              {stakeholder.metricTitle}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              {stakeholder.metricDesc}
            </p>
          </div>
          <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-tertiary">Accessibility</span>
            <h3 className="font-title text-title-md text-light-on-surface">
              {stakeholder.accessTitle}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              {stakeholder.accessDesc}
            </p>
          </div>
        </div>
      </article>

      {/* Middle Row: Crop Sector Yield Protection + Sustainability Alignment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left 7 cols: Crop Sector Impact Breakdown */}
        <article className="lg:col-span-7 h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex flex-col gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Crop Sector Impact Breakdown
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Estimated harvest yield protected across monitored test zones using early VAE anomaly
              alerts.
            </p>
          </header>

          <div className="flex flex-col gap-gutter-md">
            {SECTOR_IMPACT_ITEMS.map((item) => (
              <button
                key={item.specimenKey}
                type="button"
                onClick={() => onInspectSpecimen(item.specimenKey)}
                className="w-full text-left flex items-center gap-gutter-md rounded p-1 -m-1 hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
              >
                <CropImage
                  src={item.img}
                  alt={item.alt}
                  className="w-11 h-11 rounded object-cover shrink-0"
                />
                <div className="flex-1 flex flex-col gap-gutter-xs min-w-0">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-lg text-light-on-surface truncate">
                      {item.sectorName}
                    </span>
                    <span
                      className={`font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0 ${item.textColorClass}`}
                    >
                      {item.metricLabel}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.barColorClass}`}
                      style={{ width: `${item.barWidthPct}%` }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </article>

        {/* Right 5 cols: Sustainability & Global Goals */}
        <article className="lg:col-span-5 h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex flex-col gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Sustainability &amp; SDG Alignment
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              How early unsupervised anomaly mapping supports resilient food systems.
            </p>
          </header>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-sm">
              <div className="w-8 h-8 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <Wheat className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  SDG 2 · Zero Hunger
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Protects staple food yields (wheat, rice, maize) by catching stress before visible
                  canopy collapse.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <div className="w-8 h-8 rounded bg-light-surface-variant text-light-on-surface-variant flex items-center justify-center shrink-0">
                <Recycle className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  SDG 12 · Responsible Inputs
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Reduces excess pesticide and fertilizer runoff through localized heatmap-guided
                  spot interventions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <div className="w-8 h-8 rounded bg-light-surface-container text-light-on-surface flex items-center justify-center shrink-0">
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  SDG 13 · Climate Resilience
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Flags early drought and heat stress patches from aerial imagery, enabling faster
                  irrigation adjustments.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Bottom Row: Field Intervention & Impact Log */}
      <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface">
              Recent Field Intervention Outcomes
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Verified corrective actions triggered by CropLens VAE anomaly heatmaps.
            </p>
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {INTERVENTION_OUTCOMES.length} Verified Records
          </span>
        </header>

        <div className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Plot &amp; Crop
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Trigger MSE
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Corrective Action
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Outcome
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {INTERVENTION_OUTCOMES.map((row) => (
                <tr
                  key={row.plotAndCrop}
                  tabIndex={0}
                  onClick={() => onInspectSpecimen(row.specimenKey)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectSpecimen(row.specimenKey);
                    }
                  }}
                  className="hover:bg-light-surface-container-low cursor-pointer transition-colors duration-state-change"
                >
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                    {row.plotAndCrop}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface tabular-nums">
                    {row.triggerMse}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                    {row.action}
                  </td>
                  <td
                    className={`px-gutter-md py-gutter-sm font-label text-label-sm ${row.outcomeColorClass}`}
                  >
                    {row.outcome}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </main>
  );
}
