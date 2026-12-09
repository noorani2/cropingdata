import { useEffect, useState } from 'react';
import { AppHeader, AppPage } from './components/AppHeader';
import { AnomalyLabView, ScanHistoryEntry } from './components/AnomalyLabView';
import { EffectivenessView } from './components/EffectivenessView';
import { UniversalImpactView } from './components/UniversalImpactView';
import {
  INITIAL_SPECIMENS,
  SPECIMEN_ORDER,
  SpecimenKey,
  SpecimenRecord,
} from './data/cropData';

const HISTORY_STORAGE_KEY = 'croplens_vae_saved_history_v1';
const CUSTOM_SPECIMENS_STORAGE_KEY = 'croplens_vae_custom_specimens_v1';

const DEFAULT_HISTORY: ScanHistoryEntry[] = SPECIMEN_ORDER.map((key) => {
  const s = INITIAL_SPECIMENS[key];
  return {
    id: `seed-${key}`,
    specimenKey: key,
    label: s.shortTitle,
    mse: s.mse,
    area: s.area,
    diagnosis: s.shortDiagnosis,
    variant: s.variant,
  };
});

function loadSavedHistory(): ScanHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return DEFAULT_HISTORY;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_HISTORY;
}

function loadCustomSpecimens(): Record<string, SpecimenRecord> {
  try {
    const raw = localStorage.getItem(CUSTOM_SPECIMENS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') return parsed;
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('lab');
  const [customSpecimens, setCustomSpecimens] =
    useState<Record<string, SpecimenRecord>>(loadCustomSpecimens);
  const [activeSpecimenKey, setActiveSpecimenKey] = useState<SpecimenKey>('uploaded');
  const [history, setHistory] = useState<ScanHistoryEntry[]>(loadSavedHistory);

  const specimens: Record<string, SpecimenRecord> = {
    ...customSpecimens,
    ...INITIAL_SPECIMENS,
  };

  const specimenOrder = [
    ...Object.keys(customSpecimens),
    ...SPECIMEN_ORDER,
  ];

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_SPECIMENS_STORAGE_KEY, JSON.stringify(customSpecimens));
    } catch {
      // Ignore storage quota errors
    }
  }, [customSpecimens]);

  const handleAddUploadedSpecimen = (record: SpecimenRecord) => {
    setCustomSpecimens((prev) => ({ [record.key]: record, ...prev }));
    setActiveSpecimenKey(record.key);
  };

  const handleSaveScan = (specimen: SpecimenRecord) => {
    const entry: ScanHistoryEntry = {
      id: `saved-${Date.now()}`,
      specimenKey: specimen.key,
      label: `${specimen.title} (Saved)`,
      mse: specimen.mse,
      area: specimen.area,
      diagnosis: specimen.badgeText,
      variant: specimen.variant,
    };
    setHistory((prev) => [entry, ...prev]);
  };

  const handleInspectSpecimenFromImpact = (key: SpecimenKey) => {
    setActiveSpecimenKey(key);
    setActivePage('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <AppHeader activePage={activePage} onNavigate={setActivePage} />

      {activePage === 'lab' && (
        <AnomalyLabView
          specimens={specimens}
          specimenOrder={specimenOrder}
          activeKey={activeSpecimenKey}
          onSelectSpecimen={setActiveSpecimenKey}
          onAddUploadedSpecimen={handleAddUploadedSpecimen}
          history={history}
          onSaveScan={handleSaveScan}
        />
      )}

      {activePage === 'effectiveness' && <EffectivenessView />}

      {activePage === 'impact' && (
        <UniversalImpactView onInspectSpecimen={handleInspectSpecimenFromImpact} />
      )}
    </div>
  );
}
