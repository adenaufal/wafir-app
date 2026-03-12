export type Intent =
  | 'ziswaf'
  | 'readiness'
  | 'advisory'
  | 'greeting'
  | 'general';

const ZISWAF_KEYWORDS = [
  'zakat', 'ziswaf', 'infaq', 'sedekah', 'shadaqah', 'wakaf',
  'hitung', 'kalkulator', 'nisab', 'haul',
];

const READINESS_KEYWORDS = [
  'siap', 'kesiapan', 'readiness', 'cek kesiapan', 'syariah readiness',
  'penilaian', 'assessment',
];

const ADVISORY_KEYWORDS = [
  'pembiayaan', 'mudharabah', 'musyarakah', 'murabahah', 'ijarah',
  'kredit', 'pinjam', 'modal', 'usaha', 'bsi', 'bank syariah',
  'ojk', 'bprs', 'bmt', 'koperasi',
];

const GREETING_KEYWORDS = [
  'halo', 'hai', 'assalamualaikum', 'selamat', 'permisi', 'hei',
];

export function detectIntent(text: string): Intent {
  const lower = text.toLowerCase();

  if (ZISWAF_KEYWORDS.some((kw) => lower.includes(kw))) return 'ziswaf';
  if (READINESS_KEYWORDS.some((kw) => lower.includes(kw))) return 'readiness';
  if (ADVISORY_KEYWORDS.some((kw) => lower.includes(kw))) return 'advisory';
  if (GREETING_KEYWORDS.some((kw) => lower.includes(kw))) return 'greeting';

  return 'general';
}
