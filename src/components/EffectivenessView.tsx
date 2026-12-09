import { useState } from 'react';
import {
  BarChart3,
  Clock,
  Database,
  Gauge,
  Grid2x2,
  PiggyBank,
  Tag,
} from 'lucide-react';
import {
  BENCHMARK_ROWS,
  CROP_EFFECTIVENESS_DATA,
  CropFilterKey,
} from '../data/cropData';

const CROP_TABS: { key: CropFilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'maize', label: 'Maize' },
  { key: 'wheat', label: 'Wheat' },
  { key: 'tomato', label: 'Tomato' },
  { key: 'rice', label: 'Rice' },
];

export function EffectivenessView() {
  const [selectedCrop, setSelectedCrop] = useState<CropFilterKey>('all');
  const metrics = CROP_EFFECTIVENESS_DATA[selectedCrop];

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
      {/* Top 4 KPI Summary Row */}
      <section
        aria-label="Key Effectiveness Metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
      >
        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Early Detection Lead
            </span>
            <Clock className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-primary tabular-nums">
              4–7 Days
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Earlier than manual visual field scouting
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Anomaly ROC-AUC
            </span>
            <BarChart3 className="w-[18px] h-[18px] text-light-secondary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-secondary tabular-nums">
              0.946
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Across 4 crop species &amp; 1,240 test frames
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Stress Labels Needed
            </span>
            <Tag className="w-[18px] h-[18px] text-light-tertiary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">0%</span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Trained strictly on healthy crop baselines
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Mean Inference Time
            </span>
            <Gauge className="w-[18px] h-[18px] text-light-on-surface-variant" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              42 ms
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Per 256×256 normalized RGB image
            </p>
          </div>
        </article>
      </section>

      {/* Middle Row: Per-Crop Effectiveness & MSE Separation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left 7 cols: Interactive Crop-Type Effectiveness */}
        <article className="lg:col-span-7 h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Healthy vs. Stressed MSE Separation
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Clear reconstruction-error gap enables reliable thresholding at τ = 0.042.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter effectiveness by crop"
              className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant"
            >
              {CROP_TABS.map((tab) => {
                const active = selectedCrop === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCrop(tab.key)}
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

          {/* MSE Distribution Comparison Bars */}
          <div className="flex flex-col gap-gutter-md py-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-surface">
                  Healthy Baseline (Mean MSE)
                </span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {metrics.healthy}
                </span>
              </div>
              <div className="relative w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-secondary transition-all duration-surface-enter"
                  style={{ width: `${metrics.hw}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-surface">
                  Early Stress (Mean MSE)
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {metrics.early}
                </span>
              </div>
              <div className="relative w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
                  style={{ width: `${metrics.ew}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-surface">
                  Severe Anomaly (Mean MSE)
                </span>
                <span className="font-mono text-mono-md text-light-error tabular-nums">
                  {metrics.severe}
                </span>
              </div>
              <div className="relative w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-error transition-all duration-surface-enter"
                  style={{ width: `${metrics.sw}%` }}
                />
              </div>
            </div>
          </div>

          {/* Per-Crop Precision / Recall / F1 Summary */}
          <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
            <div className="p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Precision
              </span>
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                {metrics.p}
              </span>
            </div>
            <div className="p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Recall (Early)
              </span>
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                {metrics.r}
              </span>
            </div>
            <div className="p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                F1-Score
              </span>
              <span className="font-mono text-title-md text-light-primary tabular-nums">
                {metrics.f1}
              </span>
            </div>
          </div>
        </article>

        {/* Right 5 cols: Why VAE Excels */}
        <article className="lg:col-span-5 h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex flex-col gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Why Unsupervised VAE
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Core advantages over supervised classifiers and manual scouting.
            </p>
          </header>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-sm">
              <div className="w-8 h-8 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <Database className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Zero Diseased Labels Required
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Learns normal healthy crop appearance alone, detecting novel pests, nutrient
                  deficits, or drought without exhaustive class labels.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <div className="w-8 h-8 rounded bg-light-surface-variant text-light-on-surface-variant flex items-center justify-center shrink-0">
                <Grid2x2 className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Pixel-Level Anomaly Heatmaps
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Pinpoints exact stressed leaf regions and field patches rather than outputting a
                  single opaque image-level label.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <div className="w-8 h-8 rounded bg-light-surface-container text-light-on-surface flex items-center justify-center shrink-0">
                <PiggyBank className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Cost-Effective &amp; Scalable
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Runs on standard laptop or edge hardware (42 ms/frame) and extends cleanly to UAV
                  drone imagery and IoT sensors.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Bottom Row: Method Benchmark Table */}
      <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface">
              Comparative Method Benchmark
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Comparison against existing manual and supervised approaches cited in the Batch B14
              Literature Survey.
            </p>
          </div>
          <span
            role="status"
            className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap shrink-0"
          >
            Proposed System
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
                  Approach
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Labeled Stress Data
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Early Stress Sensitivity
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Spatial Localization
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                >
                  Field Scalability
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {BENCHMARK_ROWS.map((row) => (
                <tr
                  key={row.approach}
                  className={row.isProposed ? 'bg-light-surface-container-low' : undefined}
                >
                  <td
                    className={`px-gutter-md py-gutter-sm ${
                      row.isProposed
                        ? 'font-title text-title-md text-light-primary'
                        : 'font-body text-body-md text-light-on-surface'
                    }`}
                  >
                    {row.approach}
                  </td>
                  <td
                    className={`px-gutter-md py-gutter-sm ${
                      row.isProposed
                        ? 'font-label text-label-sm text-light-secondary'
                        : 'font-body text-body-sm text-light-on-surface-variant'
                    }`}
                  >
                    {row.labeledData}
                  </td>
                  <td
                    className={`px-gutter-md py-gutter-sm ${
                      row.isProposed
                        ? 'font-label text-label-sm text-light-secondary'
                        : 'font-body text-body-sm text-light-on-surface-variant'
                    }`}
                  >
                    {row.sensitivity}
                  </td>
                  <td
                    className={`px-gutter-md py-gutter-sm ${
                      row.isProposed
                        ? 'font-label text-label-sm text-light-secondary'
                        : 'font-body text-body-sm text-light-on-surface-variant'
                    }`}
                  >
                    {row.localization}
                  </td>
                  <td
                    className={`px-gutter-md py-gutter-sm ${
                      row.isProposed
                        ? 'font-label text-label-sm text-light-secondary'
                        : 'font-body text-body-sm text-light-on-surface-variant'
                    }`}
                  >
                    {row.scalability}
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
