export type SpecimenKey = 'uploaded' | 'maize' | 'wheat' | 'tomato' | 'rice' | string;

export type DiagnosisVariant = 'warning' | 'success' | 'error';

export interface SpecimenRecord {
  key: SpecimenKey;
  title: string;
  shortTitle: string;
  subtitle: string;
  shortDesc: string;
  img: string;
  reconstructedImg?: string;
  heatmapOverlayUrl?: string;
  heatmapCss: string;
  mse: string;
  mseNum: number;
  shortMse: string;
  area: string;
  areaNum: number;
  peak: string;
  badgeText: string;
  shortDiagnosis: string;
  variant: DiagnosisVariant;
  summary: string;
  isCustom?: boolean;
}

export const SPECIMEN_ORDER: string[] = ['uploaded', 'maize', 'wheat', 'tomato', 'rice'];

export const INITIAL_SPECIMENS: Record<string, SpecimenRecord> = {
  uploaded: {
    key: 'uploaded',
    title: 'Maize Seedling — Uploaded Capture',
    shortTitle: 'Maize Seedling — Uploaded',
    subtitle: '256×256 RGB normalized input · Localized stem-base lesion & leaf-tip stress',
    shortDesc: 'Stem-base lesion & tip stress',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDgs_93W-Rk0DkzLgRD8KrMjxoelDTnS8y1EbelIq9dFuQQSMYoeQORA9zd3vurcWZFD2mba7JVcmTqmL20AAROVLanlrAW_eZcJGXpBxLgfeJp7yGMyHhjjADzHRZZN2jADti88FaCEWxydnM0zvCfc9-pZl4Q8jHhHHNhuHUPsspOB1vWIuZQDDKWMxqWUSo84em64tNYOEB3LF5YhHgUUaIeV5KopENYc8NuizTYMeNHbIf4gkbgTw',
    mse: '0.0714',
    mseNum: 0.0714,
    shortMse: '0.071',
    area: '16.8%',
    areaNum: 16.8,
    peak: '0.136',
    badgeText: 'Early Stress Detected',
    shortDiagnosis: 'Early Stress',
    variant: 'warning',
    summary:
      'Localized lesion detected at the lower stem base with mild tip yellowing. Upper canopy leaves remain within healthy VAE bounds.',
    heatmapCss:
      'radial-gradient(circle at 65% 68%, rgba(186,26,26,0.84) 0%, rgba(217,119,6,0.56) 22%, rgba(31,108,58,0.16) 56%, transparent 82%), radial-gradient(circle at 70% 18%, rgba(217,119,6,0.62) 0%, rgba(31,108,58,0.14) 38%, transparent 65%)',
  },
  maize: {
    key: 'maize',
    title: 'Maize — Plot B4',
    shortTitle: 'Maize — Plot B4',
    subtitle: '256×256 RGB normalized input · Early nitrogen chlorosis along leaf midrib',
    shortDesc: 'Early nitrogen chlorosis',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrB4Ec0vOyBuibybW3eh2EKdGtVw7V76wiWrbztInvs_pE0CmW2fS1qdCVoNLiBzgJ1LV-Sr-kFEEVipGw58bBigV6Wj2i-2KpRLmHZ5AzjUN6Mp4HI6_KctlW5vJdtWwR6UBI5qbhEBUwxwDwNnyxpv57uMb8y01hf17fjsZf7GMP97sS4oH6MqeNjK0XpX0IA7TMzA_P_MjpbYKjtrjSGxgGgdT6YtvYXkE9jF0uJL52TrA2xbAoEG2wWS25w',
    mse: '0.0842',
    mseNum: 0.0842,
    shortMse: '0.084',
    area: '24.6%',
    areaNum: 24.6,
    peak: '0.148',
    badgeText: 'Early Stress Detected',
    shortDiagnosis: 'Early Stress',
    variant: 'warning',
    summary:
      'Localized chlorophyll loss detected along lower leaf margins. Inspect Plot B4 for early nitrogen deficiency.',
    heatmapCss:
      'radial-gradient(circle at 62% 44%, rgba(186,26,26,0.78) 0%, rgba(217,119,6,0.52) 26%, rgba(31,108,58,0.18) 62%, transparent 85%), radial-gradient(circle at 34% 68%, rgba(217,119,6,0.65) 0%, rgba(31,108,58,0.15) 45%, transparent 72%)',
  },
  wheat: {
    key: 'wheat',
    title: 'Wheat — North Canopy',
    shortTitle: 'Wheat — North Canopy',
    subtitle: '256×256 RGB normalized input · Uniform chlorophyll density across canopy',
    shortDesc: 'Healthy baseline canopy',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCjaRwQRvmL7JMXAHsnqn4YPwWsotBVjNphJ1NHMMkqlbIU9XxKYOIySjGfYZ-n8ZpS3u1du1zr5pOm1rtxCT7adzx3eUvNscfjJQ8h1O7JhJzVUDNFjeRcUEBM4bgMHtLcN7YzzYLRQ7CAvx3X6PwJ9pqIRgJWXTFbrmV5F1EbWmoPV5kwExVe1RnFCe-evtH-l4-PdEU7A_qG-1wq1v0b44mXiN-sSTUucskrj_s1phCIi3e0FoAIekEH',
    mse: '0.0148',
    mseNum: 0.0148,
    shortMse: '0.015',
    area: '1.8%',
    areaNum: 1.8,
    peak: '0.031',
    badgeText: 'Healthy Baseline',
    shortDiagnosis: 'Healthy Baseline',
    variant: 'success',
    summary:
      'Reconstruction closely matches healthy VAE training distribution. No significant crop stress anomalies found.',
    heatmapCss:
      'radial-gradient(circle at 50% 50%, rgba(31,108,58,0.28) 0%, rgba(31,108,58,0.12) 60%, transparent 90%)',
  },
  tomato: {
    key: 'tomato',
    title: 'Tomato — Greenhouse 2',
    shortTitle: 'Tomato — Greenhouse 2',
    subtitle: '256×256 RGB normalized input · Necrotic spots & foliar blight clusters',
    shortDesc: 'Early fungal leaf blight',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA0mu7SjQE3mKrcRfv5WLip0ske0KHUgaZpnB2bgUgIH5MwKtFMhntTX-H7_ZVnI8s2Or5vOUle7LpBYs7_Pu6-l9uFEC4ovrCSPUzitMsAVVYxUH40fdgq4rK0EnhUm4shPrhKboKiVTC2Zsi8-sW7pp47gQrxq5pg-RRzdvgVFL5ZgkuyhlTHdV81mxfK92EhzfFuFH61HVPvS-zDruv5Pk8UREl0F9GG0JEkj9DyTIkPrgsYluYAUo0A3Q',
    mse: '0.1194',
    mseNum: 0.1194,
    shortMse: '0.119',
    area: '38.2%',
    areaNum: 38.2,
    peak: '0.192',
    badgeText: 'High Anomaly',
    shortDiagnosis: 'High Anomaly',
    variant: 'error',
    summary:
      'High reconstruction error concentrated around leaf margins. Recommend immediate inspection for early fungal blight.',
    heatmapCss:
      'radial-gradient(circle at 46% 48%, rgba(186,26,26,0.84) 0%, rgba(217,119,6,0.58) 32%, rgba(31,108,58,0.14) 68%, transparent 90%), radial-gradient(circle at 72% 32%, rgba(186,26,26,0.72) 0%, transparent 45%)',
  },
  rice: {
    key: 'rice',
    title: 'Rice — Paddy Sector 7',
    shortTitle: 'Rice — Paddy Sector 7',
    subtitle: '256×256 UAV aerial input · Sub-canopy moisture stress patches',
    shortDesc: 'Aerial drought stress patch',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDe0chPJ4NqEBovlR-JxUh00oDR1TG0OcXf-3fYdWZcMPgFxStw_75KemRAYugRuCBXZ1T6WWU1gjJctPOu-aUOK5in42vDmrJcNBODxQzXiv5pSch5ovQ4EbzGEO_P-UY_ne8s4dX3hLBlmE2KXLGnmtszOWZ4MuMitLMMTer6TcjnWzb0mVqpwce0tInXCM50dNP2hjhgGrpmDxvmzOWgbFjhTd7uJquJmZaWkhUXZund9rza8M0Jbija',
    mse: '0.0675',
    mseNum: 0.0675,
    shortMse: '0.068',
    area: '19.4%',
    areaNum: 19.4,
    peak: '0.124',
    badgeText: 'Early Stress Detected',
    shortDiagnosis: 'Early Stress',
    variant: 'warning',
    summary:
      'Warm ochre anomalies in central paddy rows suggest early water deficit. Check irrigation channel flow.',
    heatmapCss:
      'radial-gradient(circle at 54% 56%, rgba(217,119,6,0.78) 0%, rgba(186,26,26,0.48) 28%, rgba(31,108,58,0.16) 62%, transparent 88%)',
  },
};

export type CropFilterKey = 'all' | 'maize' | 'wheat' | 'tomato' | 'rice';

export interface CropEffectivenessMetrics {
  label: string;
  healthy: string;
  hw: number;
  early: string;
  ew: number;
  severe: string;
  sw: number;
  p: string;
  r: string;
  f1: string;
}

export const CROP_EFFECTIVENESS_DATA: Record<CropFilterKey, CropEffectivenessMetrics> = {
  all: {
    label: 'All',
    healthy: '0.0148',
    hw: 14,
    early: '0.0758',
    ew: 58,
    severe: '0.1240',
    sw: 88,
    p: '92.4%',
    r: '94.1%',
    f1: '93.2%',
  },
  maize: {
    label: 'Maize',
    healthy: '0.0152',
    hw: 15,
    early: '0.0842',
    ew: 64,
    severe: '0.1310',
    sw: 91,
    p: '93.1%',
    r: '94.8%',
    f1: '93.9%',
  },
  wheat: {
    label: 'Wheat',
    healthy: '0.0148',
    hw: 14,
    early: '0.0640',
    ew: 49,
    severe: '0.1120',
    sw: 80,
    p: '94.0%',
    r: '92.5%',
    f1: '93.2%',
  },
  tomato: {
    label: 'Tomato',
    healthy: '0.0161',
    hw: 16,
    early: '0.0890',
    ew: 68,
    severe: '0.1194',
    sw: 86,
    p: '91.8%',
    r: '95.2%',
    f1: '93.5%',
  },
  rice: {
    label: 'Rice',
    healthy: '0.0139',
    hw: 13,
    early: '0.0675',
    ew: 52,
    severe: '0.1180',
    sw: 84,
    p: '90.6%',
    r: '93.4%',
    f1: '92.0%',
  },
};

export interface BenchmarkRow {
  approach: string;
  labeledData: string;
  sensitivity: string;
  localization: string;
  scalability: string;
  isProposed?: boolean;
}

export const BENCHMARK_ROWS: BenchmarkRow[] = [
  {
    approach: 'Manual Field Inspection',
    labeledData: 'None (Expert labor)',
    sensitivity: 'Low (Late symptoms)',
    localization: 'Visual notes only',
    scalability: 'Low',
  },
  {
    approach: 'Handcrafted Color Thresholds',
    labeledData: 'Rule tuning',
    sensitivity: 'Moderate (Lighting sensitive)',
    localization: 'Binary mask',
    scalability: 'Moderate',
  },
  {
    approach: 'Supervised CNN Classifier',
    labeledData: 'Large labeled dataset',
    sensitivity: 'High (Known classes only)',
    localization: 'Grad-CAM approx.',
    scalability: 'Moderate',
  },
  {
    approach: 'CropLens VAE (Proposed)',
    labeledData: 'Healthy images only',
    sensitivity: 'High (4–7 days earlier)',
    localization: 'Exact MSE Anomaly Heatmap',
    scalability: 'High (Web + UAV ready)',
    isProposed: true,
  },
];

export type StakeholderKey = 'farmers' | 'researchers' | 'policy';

export interface StakeholderContent {
  label: string;
  title: string;
  desc: string;
  metricTitle: string;
  metricDesc: string;
  accessTitle: string;
  accessDesc: string;
}

export const STAKEHOLDERS: Record<StakeholderKey, StakeholderContent> = {
  farmers: {
    label: 'Farmers & Growers',
    title: 'Fast, Visual Field Triage',
    desc: 'Upload a smartphone leaf photo and immediately see where stress is starting via intuitive amber-to-crimson heatmaps.',
    metricTitle: '27% Less Fertilizer & Spray',
    metricDesc:
      'Treat only the affected plot zone rather than applying costly inputs across an entire healthy field.',
    accessTitle: 'Zero Specialized Hardware',
    accessDesc:
      'Works with standard JPG/PNG field photos and runs in any browser without multispectral cameras.',
  },
  researchers: {
    label: 'Researchers',
    title: 'Unsupervised Anomaly Discovery',
    desc: 'Detect novel pests, nutrient deficits, and abiotic stress without collecting thousands of labeled disease samples.',
    metricTitle: '0.946 ROC-AUC Separation',
    metricDesc:
      'Clear reconstruction-error gap between healthy baselines (0.015) and early stress (0.076+) across species.',
    accessTitle: 'Extensible Latent Space',
    accessDesc:
      'Modular PyTorch/TensorFlow VAE pipeline ready for UAV drone imagery, IoT sensors, and weather fusion.',
  },
  policy: {
    label: 'Food Security & Policy',
    title: 'Regional Yield Protection',
    desc: 'Aggregate plot-level stress alerts across districts to prevent localized outbreaks from becoming regional crop failures.',
    metricTitle: '18.4% Yield Loss Prevented',
    metricDesc:
      'Early 4–7 day intervention windows protect staple harvests and stabilize smallholder farmer income.',
    accessTitle: 'Low-Cost National Scale',
    accessDesc:
      '62% lower deployment cost enables adoption across rural extension centers and agricultural universities.',
  },
};

export interface SectorImpactItem {
  specimenKey: SpecimenKey;
  sectorName: string;
  metricLabel: string;
  barWidthPct: number;
  barColorClass: string;
  textColorClass: string;
  img: string;
  alt: string;
}

export const SECTOR_IMPACT_ITEMS: SectorImpactItem[] = [
  {
    specimenKey: 'maize',
    sectorName: 'Maize — Nitrogen Chlorosis Zone',
    metricLabel: '+1.42 t/ha saved',
    barWidthPct: 78,
    barColorClass: 'bg-light-primary',
    textColorClass: 'text-light-primary',
    img: INITIAL_SPECIMENS.maize.img,
    alt: 'Maize Plot B4',
  },
  {
    specimenKey: 'wheat',
    sectorName: 'Wheat — North Canopy Baseline',
    metricLabel: '98.2% healthy',
    barWidthPct: 96,
    barColorClass: 'bg-light-secondary',
    textColorClass: 'text-light-secondary',
    img: INITIAL_SPECIMENS.wheat.img,
    alt: 'Wheat North Canopy',
  },
  {
    specimenKey: 'tomato',
    sectorName: 'Tomato — Early Leaf Blight',
    metricLabel: '+2.15 t/ha saved',
    barWidthPct: 86,
    barColorClass: 'bg-light-error',
    textColorClass: 'text-light-error',
    img: INITIAL_SPECIMENS.tomato.img,
    alt: 'Tomato Greenhouse 2',
  },
  {
    specimenKey: 'rice',
    sectorName: 'Rice — Paddy Drought Patch',
    metricLabel: '+1.18 t/ha saved',
    barWidthPct: 71,
    barColorClass: 'bg-light-primary',
    textColorClass: 'text-light-primary',
    img: INITIAL_SPECIMENS.rice.img,
    alt: 'Rice Paddy Sector 7',
  },
];

export interface InterventionOutcomeRow {
  specimenKey: SpecimenKey;
  plotAndCrop: string;
  triggerMse: string;
  action: string;
  outcome: string;
  outcomeColorClass: string;
}

export const INTERVENTION_OUTCOMES: InterventionOutcomeRow[] = [
  {
    specimenKey: 'maize',
    plotAndCrop: 'Maize — Plot B4',
    triggerMse: '0.0842',
    action: 'Targeted nitrogen side-dress (24% area)',
    outcome: 'Recovered in 6 days',
    outcomeColorClass: 'text-light-secondary',
  },
  {
    specimenKey: 'tomato',
    plotAndCrop: 'Tomato — Greenhouse 2',
    triggerMse: '0.1194',
    action: 'Spot fungicide & leaf pruning',
    outcome: 'Blight spread halted',
    outcomeColorClass: 'text-light-secondary',
  },
  {
    specimenKey: 'rice',
    plotAndCrop: 'Rice — Paddy Sector 7',
    triggerMse: '0.0675',
    action: 'Irrigation valve rebalancing',
    outcome: 'Moisture stabilized',
    outcomeColorClass: 'text-light-secondary',
  },
  {
    specimenKey: 'wheat',
    plotAndCrop: 'Wheat — North Canopy',
    triggerMse: '0.0148',
    action: 'No intervention needed (Healthy baseline)',
    outcome: '100% spray saved',
    outcomeColorClass: 'text-light-primary',
  },
];
