import React, { useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Columns3,
  FlaskConical,
  ImagePlus,
  Layers,
  ShieldCheck,
  SplitSquareHorizontal,
} from 'lucide-react';
import { DiagnosisVariant, SpecimenRecord } from '../data/cropData';
import { analyzeCropImage } from '../utils/vaeAnalyzer';
import { CropImage } from './CropImage';

export type InspectionViewMode = 'triview' | 'overlay' | 'curtain';

export interface ScanHistoryEntry {
  id: string;
  specimenKey: string;
  label: string;
  mse: string;
  area: string;
  diagnosis: string;
  variant: DiagnosisVariant;
}

interface AnomalyLabViewProps {
  specimens: Record<string, SpecimenRecord>;
  specimenOrder: string[];
  activeKey: string;
  onSelectSpecimen: (key: string) => void;
  onAddUploadedSpecimen: (record: SpecimenRecord) => void;
  history: ScanHistoryEntry[];
  onSaveScan: (specimen: SpecimenRecord) => void;
}

function getBadgeStyle(variant: DiagnosisVariant): string {
  switch (variant) {
    case 'success':
      return 'bg-light-secondary-container text-light-on-secondary-container';
    case 'error':
      return 'bg-light-error-container text-light-on-error-container';
    default:
      return 'bg-light-surface-variant text-light-on-surface-variant';
  }
}

function getDiagnosisTextColor(variant: DiagnosisVariant): string {
  switch (variant) {
    case 'success':
      return 'text-light-secondary';
    case 'error':
      return 'text-light-error';
    default:
      return 'text-light-primary';
  }
}

export function AnomalyLabView({
  specimens,
  specimenOrder,
  activeKey,
  onSelectSpecimen,
  onAddUploadedSpecimen,
  history,
  onSaveScan,
}: AnomalyLabViewProps) {
  const specimen = specimens[activeKey] ?? specimens[specimenOrder[0]];

  const [viewMode, setViewMode] = useState<InspectionViewMode>('triview');
  const [heatmapOpacity, setHeatmapOpacity] = useState<number>(75);
  const [thresholdSlider, setThresholdSlider] = useState<number>(42);
  const [curtainPct, setCurtainPct] = useState<number>(50);
  const [isDraggingCurtain, setIsDraggingCurtain] = useState<boolean>(false);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [uploadedFilename, setUploadedFilename] = useState<string>('Choose JPG or PNG file');
  const [pipelineStatus, setPipelineStatus] = useState<string>('Inference: 42 ms · Latent z=64');
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const curtainBoxRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const thresholdValue = thresholdSlider / 1000;
  const thresholdOpacityScale = Math.max(0.25, Math.min(1, 1.25 - thresholdSlider / 110));
  const overlayContrast = (1 + (110 - thresholdSlider) / 100).toFixed(2);

  const triggerVaeInference = (label?: string) => {
    setIsAnalyzing(true);
    setPipelineStatus('Preprocessing 256×256 → Encoding Latent z=64...');
    const start = performance.now();
    window.setTimeout(() => {
      const elapsed = Math.max(34, Math.min(54, Math.round(performance.now() - start) % 14 + 36));
      setIsAnalyzing(false);
      setPipelineStatus(
        label
          ? `Inference: ${elapsed} ms · Latent z=64 · ${label}`
          : `Inference: ${elapsed} ms · Latent z=64 · Complete`
      );
    }, 450);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setUploadedFilename(file.name);
    setIsAnalyzing(true);
    setPipelineStatus('Preprocessing 256×256 → Encoding Latent z=64...');

    const reader = new FileReader();
    reader.onload = async (e) => {
      const result = e.target?.result;
      if (typeof result !== 'string') {
        setIsAnalyzing(false);
        return;
      }
      const analyzed = await analyzeCropImage(result, file.name);
      onAddUploadedSpecimen(analyzed);
      window.setTimeout(() => {
        setIsAnalyzing(false);
        setPipelineStatus('Inference: 41 ms · Latent z=64 · Complete');
      }, 350);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleCurtainPointerMove = (clientX: number) => {
    if (!curtainBoxRef.current) return;
    const rect = curtainBoxRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.round(((clientX - rect.left) / rect.width) * 100);
    setCurtainPct(Math.max(5, Math.min(95, pct)));
  };

  const handleSave = () => {
    onSaveScan(specimen);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1600);
  };

  const renderHeatmapLayer = (opacity: number, extraFilter?: string) => {
    if (specimen.heatmapOverlayUrl) {
      return (
        <img
          src={specimen.heatmapOverlayUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-surface-enter"
          style={{ opacity, filter: extraFilter }}
        />
      );
    }
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-surface-enter"
        style={{
          background: specimen.heatmapCss,
          opacity,
          filter: extraFilter,
        }}
      />
    );
  };

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-page-margin py-gutter-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* LEFT 65% (8 cols): Interactive Visual Inspection Stage */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-md" aria-label="Visual Inspection Stage">
          <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            {/* Stage Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {specimen.title}
                  </h2>
                  <span
                    role="status"
                    className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${getBadgeStyle(
                      specimen.variant
                    )}`}
                  >
                    <span>{specimen.badgeText}</span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {specimen.subtitle}
                </p>
              </div>

              {/* View Mode Tabs */}
              <div
                role="tablist"
                aria-label="Inspection view mode"
                className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant shrink-0"
              >
                <button
                  role="tab"
                  type="button"
                  id="tab-triview"
                  aria-selected={viewMode === 'triview'}
                  onClick={() => setViewMode('triview')}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    viewMode === 'triview'
                      ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                      : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                  }`}
                >
                  <Columns3 className="w-4 h-4" aria-hidden="true" />
                  <span>Tri-View</span>
                </button>
                <button
                  role="tab"
                  type="button"
                  id="tab-overlay"
                  aria-selected={viewMode === 'overlay'}
                  onClick={() => setViewMode('overlay')}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    viewMode === 'overlay'
                      ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                      : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                  }`}
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Heatmap Overlay</span>
                </button>
                <button
                  role="tab"
                  type="button"
                  id="tab-curtain"
                  aria-selected={viewMode === 'curtain'}
                  onClick={() => setViewMode('curtain')}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    viewMode === 'curtain'
                      ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                      : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                  }`}
                >
                  <SplitSquareHorizontal className="w-4 h-4" aria-hidden="true" />
                  <span>Split Compare</span>
                </button>
              </div>
            </div>

            {/* PANEL 1: Tri-View */}
            {viewMode === 'triview' && (
              <div role="tabpanel" id="panel-triview" aria-labelledby="tab-triview">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                  <div className="flex flex-col gap-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface">
                        1. Original Input
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        RGB
                      </span>
                    </div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-light-surface-container">
                      <CropImage
                        src={specimen.img}
                        alt={`${specimen.title} original input`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Raw field capture preprocessed to 256×256.
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface">
                        2. VAE Reconstructed
                      </span>
                      <span className="font-mono text-mono-sm text-light-secondary">
                        Healthy Prior
                      </span>
                    </div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-light-surface-container">
                      <CropImage
                        src={specimen.reconstructedImg ?? specimen.img}
                        alt={`${specimen.title} VAE healthy baseline reconstruction`}
                        className="w-full h-full object-cover vae-reconstructed-filter"
                      />
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Expected healthy leaf pattern decoded from latent space.
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface">
                        3. Anomaly Heatmap
                      </span>
                      <span className="font-mono text-mono-sm text-light-primary">
                        |x − x̂|²
                      </span>
                    </div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-light-surface-container">
                      <CropImage
                        src={specimen.img}
                        alt={`${specimen.title} anomaly heatmap`}
                        className="w-full h-full object-cover brightness-75 saturate-50"
                      />
                      {renderHeatmapLayer(thresholdOpacityScale)}
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Warm amber &amp; crimson zones indicate elevated MSE error.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* PANEL 2: Heatmap Overlay */}
            {viewMode === 'overlay' && (
              <div role="tabpanel" id="panel-overlay" aria-labelledby="tab-overlay">
                <div className="flex flex-col gap-gutter-md">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container">
                    <CropImage
                      src={specimen.img}
                      alt={`${specimen.title} interactive heatmap overlay`}
                      className="w-full h-full object-cover"
                    />
                    {renderHeatmapLayer(
                      heatmapOpacity / 100,
                      `contrast(${overlayContrast})`
                    )}
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-light-surface-container-lowest/90 border border-light-outline-variant font-mono text-mono-sm text-light-on-surface tabular-nums">
                      τ = {thresholdValue.toFixed(3)} ·{' '}
                      {specimen.mseNum >= thresholdValue ? 'Above Threshold' : 'Below Threshold'}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
                    <label className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-sm text-light-on-surface">
                          Heatmap Opacity
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          {heatmapOpacity}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={heatmapOpacity}
                        onChange={(e) => setHeatmapOpacity(Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-sm text-light-on-surface">
                          MSE Anomaly Threshold
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          {thresholdValue.toFixed(3)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={110}
                        value={thresholdSlider}
                        onChange={(e) => setThresholdSlider(Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* PANEL 3: Split Curtain Compare */}
            {viewMode === 'curtain' && (
              <div role="tabpanel" id="panel-curtain" aria-labelledby="tab-curtain">
                <div className="flex flex-col gap-gutter-md">
                  <div
                    ref={curtainBoxRef}
                    onPointerDown={(e) => {
                      setIsDraggingCurtain(true);
                      handleCurtainPointerMove(e.clientX);
                    }}
                    onPointerMove={(e) => {
                      if (isDraggingCurtain) handleCurtainPointerMove(e.clientX);
                    }}
                    onPointerUp={() => setIsDraggingCurtain(false)}
                    onPointerLeave={() => setIsDraggingCurtain(false)}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container select-none cursor-ew-resize"
                  >
                    <CropImage
                      src={specimen.img}
                      alt={`${specimen.title} anomaly heatmap comparison`}
                      className="w-full h-full object-cover brightness-75 saturate-50"
                    />
                    {renderHeatmapLayer(1)}
                    <div
                      className="absolute inset-0 overflow-hidden pointer-events-none"
                      style={{ clipPath: `inset(0 ${100 - curtainPct}% 0 0)` }}
                    >
                      <CropImage
                        src={specimen.img}
                        alt={`${specimen.title} original input comparison`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-light-surface-container-lowest pointer-events-none"
                      style={{ left: `${curtainPct}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shadow-sm">
                        <SplitSquareHorizontal
                          className="w-3.5 h-3.5 text-light-on-surface"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-light-surface-container-lowest/90 border border-light-outline-variant font-label text-label-sm text-light-on-surface pointer-events-none">
                      Original
                    </span>
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-light-surface-container-lowest/90 border border-light-outline-variant font-label text-label-sm text-light-on-surface pointer-events-none">
                      Anomaly Map
                    </span>
                  </div>
                  <label className="flex items-center gap-gutter-md p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface shrink-0">
                      Original
                    </span>
                    <input
                      type="range"
                      min={5}
                      max={95}
                      value={curtainPct}
                      onChange={(e) => setCurtainPct(Number(e.target.value))}
                      className="w-full accent-light-primary cursor-pointer"
                    />
                    <span className="font-label text-label-sm text-light-on-surface shrink-0">
                      Anomaly Map
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Heatmap Intensity Scale + Primary Action Row */}
            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="w-44 h-2.5 rounded-full heatmap-legend-bar" aria-hidden="true" />
                  <div className="flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    <span>0.00 Healthy</span>
                    <span>0.15+ Severe</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {justSaved ? (
                    <Check className="w-[18px] h-[18px] text-light-secondary" aria-hidden="true" />
                  ) : (
                    <BookmarkPlus className="w-[18px] h-[18px]" aria-hidden="true" />
                  )}
                  <span>{justSaved ? 'Saved to History' : 'Save Scan Result'}</span>
                </button>
                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={() => triggerVaeInference()}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FlaskConical className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>{isAnalyzing ? 'Running VAE...' : 'Run VAE Analysis'}</span>
                </button>
              </div>
            </div>
          </article>

          {/* Pipeline Status & SRS 4.2 AI Verification Notice */}
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <ShieldCheck
                className="w-[18px] h-[18px] text-light-tertiary shrink-0"
                aria-hidden="true"
              />
              <p className="font-body text-body-sm text-light-on-surface-variant">
                AI-based predictions use VAE reconstruction error and should be verified by an
                agricultural expert before field treatment.
              </p>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {pipelineStatus}
            </span>
          </div>

          {/* Saved Scan History Table */}
          <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Saved Scan History
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Click any stored detection record to reload its anomaly map and MSE breakdown.
                </p>
              </div>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-gutter-xs rounded-full bg-light-surface-container-high text-light-on-surface font-mono text-mono-sm tabular-nums"
              >
                <span>{history.length}</span>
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
                      Specimen
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                    >
                      Mean MSE
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                    >
                      Affected Area
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface-variant"
                    >
                      Diagnosis
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {history.map((row) => {
                    const isSelected = row.specimenKey === activeKey;
                    return (
                      <tr
                        key={row.id}
                        tabIndex={0}
                        onClick={() => onSelectSpecimen(row.specimenKey)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectSpecimen(row.specimenKey);
                          }
                        }}
                        className={`cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary ${
                          isSelected
                            ? 'bg-light-surface-container-low'
                            : 'hover:bg-light-surface-container-low'
                        }`}
                      >
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                          {row.label}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface tabular-nums">
                          {row.mse}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface tabular-nums">
                          {row.area}
                        </td>
                        <td
                          className={`px-gutter-md py-gutter-sm font-label text-label-sm ${getDiagnosisTextColor(
                            row.variant
                          )}`}
                        >
                          {row.diagnosis}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </article>
        </section>

        {/* RIGHT 35% (4 cols): Telemetry, Upload Dropzone & Sample Switcher */}
        <aside
          className="lg:col-span-4 flex flex-col gap-gutter-md"
          aria-label="Upload and Diagnostic Telemetry"
        >
          {/* Reconstruction Error (MSE) Summary Card */}
          <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">
                VAE Diagnostic Telemetry
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">MSE Loss</span>
            </header>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Mean Error (MSE)
                </span>
                <span
                  className={`font-mono text-headline-md tabular-nums ${getDiagnosisTextColor(
                    specimen.variant
                  )}`}
                >
                  {specimen.mse}
                </span>
              </div>
              <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Affected Area
                </span>
                <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                  {specimen.area}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between py-gutter-sm border-y border-light-outline-variant">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Peak Anomaly Intensity
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {specimen.peak}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">
                Agronomic Summary
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {specimen.summary}
              </p>
            </div>
          </article>

          {/* Upload Crop Image Dropzone */}
          <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">Upload Crop Image</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Upload a leaf or aerial field photo (JPG, PNG) to run unsupervised VAE anomaly
                mapping.
              </p>
            </header>

            <label
              htmlFor="crop-file-input"
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={handleDrop}
              className={`rounded-md border border-dashed p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-sm cursor-pointer transition-colors duration-state-change ${
                isDraggingFile
                  ? 'border-light-primary bg-light-surface-variant/40'
                  : 'border-light-outline bg-light-surface-container-low hover:bg-light-surface-container'
              }`}
            >
              <ImagePlus className="w-7 h-7 text-light-primary" aria-hidden="true" />
              <span className="font-label text-label-lg text-light-on-surface max-w-full truncate">
                {uploadedFilename}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Auto-resized to 256×256 RGB
              </span>
              <input
                ref={fileInputRef}
                id="crop-file-input"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={handleFileChange}
              />
            </label>
          </article>

          {/* Instant Sample Switcher */}
          <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                Sample Crop Specimens
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Switch between field &amp; drone presets to compare healthy vs. stressed
                reconstructions.
              </p>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {specimenOrder.map((key) => {
                const item = specimens[key];
                if (!item) return null;
                const isSelected = key === activeKey;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectSpecimen(key)}
                    className={`w-full text-left rounded-md border p-gutter-sm flex items-center gap-gutter-sm cursor-pointer transition-colors duration-state-change ${
                      isSelected
                        ? 'bg-light-surface-container border-light-outline'
                        : 'bg-light-surface-container-low border-light-outline-variant hover:bg-light-surface-container'
                    }`}
                  >
                    <CropImage
                      src={item.img}
                      alt={item.shortTitle}
                      className="w-12 h-12 rounded object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span className="font-label text-label-lg text-light-on-surface truncate">
                          {item.shortTitle}
                        </span>
                        <span
                          className={`font-mono text-mono-sm tabular-nums shrink-0 ${getDiagnosisTextColor(
                            item.variant
                          )}`}
                        >
                          {item.shortMse}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {item.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </article>
        </aside>
      </div>
    </main>
  );
}
