import { ReadinessAnswer, ReadinessResult } from '@/types';

export interface ReadinessQuestion {
  id: string;
  text: string;
  options: string[];
  scores: number[];
}

export const questions: ReadinessQuestion[] = [
  {
    id: 'rekening_syariah',
    text: 'Apakah usahamu sudah punya rekening bank syariah?',
    options: ['Ya', 'Tidak'],
    scores: [20, 0],
  },
  {
    id: 'laporan_keuangan',
    text: 'Apakah kamu punya catatan keuangan usaha (minimal pembukuan sederhana)?',
    options: ['Ya, lengkap', 'Ya, sederhana', 'Belum ada'],
    scores: [20, 10, 0],
  },
  {
    id: 'omzet',
    text: 'Berapa omzet bulanan usahamu?',
    options: ['> Rp 50 juta', 'Rp 10–50 juta', '< Rp 10 juta'],
    scores: [20, 15, 5],
  },
  {
    id: 'halal',
    text: 'Apakah produk/jasa usahamu halal?',
    options: ['Ya, sudah sertifikat halal', 'Ya, tapi belum sertifikat', 'Belum yakin'],
    scores: [15, 10, 0],
  },
  {
    id: 'usaha_berjalan',
    text: 'Sudah berapa lama usahamu berjalan?',
    options: ['> 2 tahun', '1–2 tahun', '< 1 tahun'],
    scores: [15, 10, 5],
  },
  {
    id: 'pernah_pinjam',
    text: 'Apakah pernah mengajukan pembiayaan/pinjaman usaha sebelumnya?',
    options: ['Ya, dan lancar', 'Pernah tapi macet', 'Belum pernah'],
    scores: [10, 0, 5],
  },
  {
    id: 'tujuan',
    text: 'Untuk apa pembiayaan yang kamu butuhkan?',
    options: ['Modal kerja', 'Beli peralatan/aset', 'Ekspansi usaha'],
    scores: [10, 10, 10],
  },
];

export function hitungReadiness(jawaban: ReadinessAnswer): ReadinessResult {
  const total = Object.values(jawaban).reduce((a, b) => a + b, 0);
  const maxScore = 110;
  const persentase = Math.round((total / maxScore) * 100);

  let level: string;
  let rekomendasi: string[];

  if (persentase >= 75) {
    level = '🟢 Siap';
    rekomendasi = [
      'Kunjungi BSI atau BPRS terdekat untuk konsultasi produk mudharabah/musyarakah',
      'Siapkan dokumen: KTP, NPWP, laporan keuangan 6 bulan, surat usaha',
    ];
  } else if (persentase >= 50) {
    level = '🟡 Hampir Siap';
    rekomendasi = [
      'Lengkapi pembukuan usaha dulu (bisa pakai aplikasi gratis seperti BukuKas)',
      'Daftar rekening tabungan syariah sebagai langkah awal',
    ];
  } else {
    level = '🔴 Perlu Persiapan';
    rekomendasi = [
      'Mulai dengan membuka rekening di bank syariah',
      'Ikuti program literasi keuangan syariah di OJK atau MES (Masyarakat Ekonomi Syariah)',
    ];
  }

  return { skor: persentase, level, rekomendasi };
}

export function formatReadinessOutput(result: ReadinessResult): string {
  const lines = [
    '📊 *Hasil Cek Kesiapan Syariah Wafir*',
    '',
    `Skor kesiapanmu: ${result.skor}/100`,
    `Status: ${result.level}`,
    '',
    'Langkah yang bisa dilakukan sekarang:',
    ...result.rekomendasi.map((r, i) => `${i + 1}. ${r}`),
    '',
    'Mau saya jelaskan lebih lanjut produk pembiayaan yang cocok untuk profilmu? 😊',
  ];

  return lines.join('\n');
}
