'use client';

import { useState } from 'react';

interface ZiswafCalculatorProps {
  type: 'zakat_mal' | 'zakat_penghasilan' | 'infaq';
  onResult: (formattedOutput: string) => void;
}

export function ZiswafCalculator({ type, onResult }: ZiswafCalculatorProps) {
  const [loading, setLoading] = useState(false);

  // Zakat Mal state
  const [totalAset, setTotalAset] = useState('');
  const [totalHutang, setTotalHutang] = useState('');

  // Zakat Penghasilan state
  const [penghasilan, setPenghasilan] = useState('');
  const [pengeluaran, setPengeluaran] = useState('');

  async function handleSubmit() {
    setLoading(true);
    try {
      let body: Record<string, unknown> = { type };

      if (type === 'zakat_mal') {
        body = { type, totalAset: parseRupiah(totalAset), totalHutang: parseRupiah(totalHutang) };
      } else if (type === 'zakat_penghasilan') {
        body = { type, penghasilanBulanan: parseRupiah(penghasilan), pengeluaranBulanan: parseRupiah(pengeluaran) };
      }

      const res = await fetch('/api/ziswaf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      onResult(data.formattedOutput);
    } finally {
      setLoading(false);
    }
  }

  function parseRupiah(val: string): number {
    return Number(val.replace(/[^0-9]/g, '')) || 0;
  }

  function formatInput(val: string): string {
    const num = val.replace(/[^0-9]/g, '');
    return num ? Number(num).toLocaleString('id-ID') : '';
  }

  if (type === 'infaq') {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm mt-2">
        <p className="text-sm text-gray-600 mb-3">
          Infaq & shadaqah tidak terikat nisab. Klik tombol di bawah untuk info lebih lanjut.
        </p>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          aria-busy={loading}
          className="w-full bg-[#006B3F] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#005432] disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-2"
        >
          {loading ? 'Memuat…' : 'Lihat Info Infaq'}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm mt-2 space-y-3">
      {type === 'zakat_mal' ? (
        <>
          <div>
            <label htmlFor="total-aset" className="text-xs font-medium text-gray-600 block mb-1">Total Aset (Rp)</label>
            <input
              id="total-aset"
              name="total-aset"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={totalAset}
              onChange={(e) => setTotalAset(formatInput(e.target.value))}
              placeholder="Contoh: 200.000.000"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-1"
            />
          </div>
          <div>
            <label htmlFor="total-hutang" className="text-xs font-medium text-gray-600 block mb-1">Total Hutang (Rp)</label>
            <input
              id="total-hutang"
              name="total-hutang"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={totalHutang}
              onChange={(e) => setTotalHutang(formatInput(e.target.value))}
              placeholder="Contoh: 50.000.000"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-1"
            />
          </div>
        </>
      ) : (
        <>
          <div>
            <label htmlFor="penghasilan-bulanan" className="text-xs font-medium text-gray-600 block mb-1">Penghasilan Bulanan (Rp)</label>
            <input
              id="penghasilan-bulanan"
              name="penghasilan-bulanan"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={penghasilan}
              onChange={(e) => setPenghasilan(formatInput(e.target.value))}
              placeholder="Contoh: 15.000.000"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-1"
            />
          </div>
          <div>
            <label htmlFor="pengeluaran-bulanan" className="text-xs font-medium text-gray-600 block mb-1">Pengeluaran Bulanan (Rp)</label>
            <input
              id="pengeluaran-bulanan"
              name="pengeluaran-bulanan"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={pengeluaran}
              onChange={(e) => setPengeluaran(formatInput(e.target.value))}
              placeholder="Contoh: 8.000.000"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-1"
            />
          </div>
        </>
      )}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        aria-busy={loading}
        className="w-full bg-[#006B3F] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#005432] disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-2"
      >
        {loading ? 'Menghitung…' : 'Hitung Sekarang'}
      </button>
    </div>
  );
}
