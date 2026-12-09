import { Sprout } from 'lucide-react';

export type AppPage = 'lab' | 'effectiveness' | 'impact';

interface AppHeaderProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const PAGE_HEADER_META: Record<AppPage, { tag: string; subtitle: string }> = {
  lab: {
    tag: 'v1.4 · Unsupervised',
    subtitle: 'Early Crop Stress Detection & Anomaly Mapping via Variational Autoencoder',
  },
  effectiveness: {
    tag: 'Effectiveness & Benchmarks',
    subtitle: 'Unsupervised Early Crop Stress Evaluation · Batch B14',
  },
  impact: {
    tag: 'Universal Impact Overview',
    subtitle: 'Agricultural Productivity, Resource Optimization & Food Security Impact · Batch B14',
  },
};

export function AppHeader({ activePage, onNavigate }: AppHeaderProps) {
  const meta = PAGE_HEADER_META[activePage];

  const navItems: { id: AppPage; label: string }[] = [
    { id: 'lab', label: 'Anomaly Lab' },
    { id: 'effectiveness', label: 'Effectiveness' },
    { id: 'impact', label: 'Universal Impact' },
  ];

  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1360px] mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <Sprout className="w-[22px] h-[22px]" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline gap-gutter-sm">
              <h1 className="font-display text-headline-lg text-light-on-surface leading-none whitespace-nowrap">
                CropLens VAE
              </h1>
              <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                {meta.tag}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {meta.subtitle}
            </p>
          </div>
        </div>

        <nav
          aria-label="Primary app navigation"
          className="flex items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant"
        >
          {navItems.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`px-gutter-sm py-gutter-xs rounded font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                  active
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
            <span>VAE-256 Model Ready</span>
          </span>
        </div>
      </div>
    </header>
  );
}
