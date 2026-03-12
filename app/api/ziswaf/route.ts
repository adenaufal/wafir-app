import { NextRequest, NextResponse } from 'next/server';
import { hitungZakatMal, hitungZakatPenghasilan, formatZakatMalOutput, formatZakatPenghasilanOutput } from '@/lib/ziswaf';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type } = body;

    if (type === 'zakat_mal') {
      const { totalAset, totalHutang } = body;
      const result = hitungZakatMal(Number(totalAset), Number(totalHutang));
      const formattedOutput = formatZakatMalOutput(Number(totalAset), Number(totalHutang));
      return NextResponse.json({ result, formattedOutput, type: 'zakat_mal' });
    }

    if (type === 'zakat_penghasilan') {
      const { penghasilanBulanan, pengeluaranBulanan } = body;
      const result = hitungZakatPenghasilan(Number(penghasilanBulanan), Number(pengeluaranBulanan));
      const formattedOutput = formatZakatPenghasilanOutput(Number(penghasilanBulanan), Number(pengeluaranBulanan));
      return NextResponse.json({ result, formattedOutput, type: 'zakat_penghasilan' });
    }

    if (type === 'infaq') {
      const formattedOutput =
        '💚 *Infaq & Shadaqah*\n\nInfaq tidak terikat nisab atau haul — kamu bebas berinfaq berapa pun dan kapan pun sesuai kemampuan.\n\nBeberapa lembaga terpercaya: BAZNAS, Dompet Dhuafa, Yatim Mandiri, Rumah Zakat.\n\nSemoga berkah usahamu! 🤲';
      return NextResponse.json({ formattedOutput, type: 'infaq' });
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  } catch (error) {
    console.error('ZISWAF API error:', error);
    return NextResponse.json({ error: 'Calculation error' }, { status: 500 });
  }
}
