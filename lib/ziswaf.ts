import { ZakatResult } from '@/types';

// Nisab 2026 (hardcode, update manual per bulan)
const NISAB_EMAS_GRAM = 85; // gram emas
const HARGA_EMAS_PER_GRAM = 1_650_000; // IDR
export const NISAB_IDR = NISAB_EMAS_GRAM * HARGA_EMAS_PER_GRAM; // ~140,25 juta

// Zakat Mal: 2,5% dari total aset bersih jika >= nisab dan sudah haul (1 tahun)
export function hitungZakatMal(totalAset: number, totalHutang: number): ZakatResult {
  const asetBersih = totalAset - totalHutang;
  const wajibZakat = asetBersih >= NISAB_IDR;
  const jumlahZakat = wajibZakat ? asetBersih * 0.025 : 0;
  return { wajibZakat, jumlahZakat, nisabIDR: NISAB_IDR, asetBersih };
}

// Zakat Penghasilan: 2,5% dari penghasilan bersih per tahun jika >= nisab
export function hitungZakatPenghasilan(penghasilanBulanan: number, pengeluaranBulanan: number): ZakatResult {
  const penghasilanBersihTahunan = (penghasilanBulanan - pengeluaranBulanan) * 12;
  const wajibZakat = penghasilanBersihTahunan >= NISAB_IDR;
  const jumlahZakat = wajibZakat ? penghasilanBersihTahunan * 0.025 : 0;
  return { wajibZakat, jumlahZakat, nisabIDR: NISAB_IDR };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatZakatMalOutput(totalAset: number, totalHutang: number): string {
  const result = hitungZakatMal(totalAset, totalHutang);
  const lines = [
    '🧮 *Hasil Hitung Zakat Mal*',
    '',
    `Total aset bersih: ${formatRupiah(result.asetBersih ?? 0)}`,
    `Nisab saat ini: ${formatRupiah(result.nisabIDR)} (setara 85g emas)`,
    '',
  ];

  if (result.wajibZakat) {
    lines.push(
      '✅ Usahamu wajib zakat!',
      `Jumlah zakat: ${formatRupiah(result.jumlahZakat)}/tahun`,
      `(${formatRupiah(result.jumlahZakat / 12)}/bulan jika dicicil)`,
      '',
      'Bisa disalurkan ke BAZNAS atau lembaga zakat resmi terdekat. Mau saya bantu cari infonya?'
    );
  } else {
    lines.push(
      '❌ Belum wajib zakat tahun ini.',
      `Aset bersihmu (${formatRupiah(result.asetBersih ?? 0)}) masih di bawah nisab (${formatRupiah(result.nisabIDR)}).`,
      '',
      'Tapi kamu bisa tetap berinfaq atau bershadaqah sesuai kemampuan, insya Allah berkah! 😊'
    );
  }

  return lines.join('\n');
}

export function formatZakatPenghasilanOutput(penghasilanBulanan: number, pengeluaranBulanan: number): string {
  const result = hitungZakatPenghasilan(penghasilanBulanan, pengeluaranBulanan);
  const penghasilanBersihTahunan = (penghasilanBulanan - pengeluaranBulanan) * 12;

  const lines = [
    '🧮 *Hasil Hitung Zakat Penghasilan*',
    '',
    `Penghasilan bersih/bulan: ${formatRupiah(penghasilanBulanan - pengeluaranBulanan)}`,
    `Penghasilan bersih/tahun: ${formatRupiah(penghasilanBersihTahunan)}`,
    `Nisab saat ini: ${formatRupiah(result.nisabIDR)} (setara 85g emas)`,
    '',
  ];

  if (result.wajibZakat) {
    lines.push(
      '✅ Penghasilanmu wajib zakat!',
      `Jumlah zakat: ${formatRupiah(result.jumlahZakat)}/tahun`,
      `(${formatRupiah(result.jumlahZakat / 12)}/bulan jika dicicil)`,
      '',
      'Bisa disalurkan ke BAZNAS atau lembaga zakat terpercaya. Mau saya bantu lebih lanjut?'
    );
  } else {
    lines.push(
      '❌ Penghasilanmu belum mencapai nisab tahun ini.',
      `Penghasilan bersih tahunanmu (${formatRupiah(penghasilanBersihTahunan)}) masih di bawah nisab.`,
      '',
      'Kamu tetap bisa berinfaq sesuai kemampuan. Semangat terus usahanya! 💪'
    );
  }

  return lines.join('\n');
}
