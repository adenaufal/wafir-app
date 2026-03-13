import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF5] font-sans">
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:bg-[#006B3F] focus-visible:text-white focus-visible:px-4 focus-visible:py-2 focus-visible:rounded-lg"
      >
        Lewati ke konten utama
      </a>

      {/* Sticky Nav */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#006B3F] flex items-center justify-center text-[#D4AF37] font-bold text-sm">
              W
            </div>
            <span className="font-bold text-[#1A1A1A] text-lg tracking-tight">Wafir</span>
          </div>
          <Link
            href="/demo"
            className="bg-[#006B3F] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#005432] transition-colors focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-2"
          >
            Coba Gratis
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section id="main-content" className="bg-[#006B3F] overflow-hidden" aria-label="Hero">
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-[#D4AF37]/30">
              🏆 PIDI DIGDAYA X · Bank Indonesia + OJK
            </div>
            <h1
              className="text-4xl md:text-5xl font-bold leading-tight text-white mb-5"
              style={{ textWrap: 'balance' } as React.CSSProperties}
            >
              Penasihat syariah,{' '}
              <span className="text-[#D4AF37]">semudah chat</span>
            </h1>
            <p className="text-green-100 text-lg leading-relaxed mb-8">
              65,5 juta UMKM Indonesia, kini punya penasihat keuangan
              syariah sendiri. Tanpa download. Tanpa biaya. Cukup chat.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-white px-7 py-3.5 rounded-full font-semibold hover:bg-[#b8942f] transition-colors shadow-lg focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#006B3F] [touch-action:manipulation]"
              >
                Coba Demo Sekarang →
              </Link>
            </div>
            <p className="mt-4 text-green-200 text-xs">
              Gratis · Tanpa registrasi · Berbasis regulasi OJK &amp; BI
            </p>
          </div>

          {/* Right: phone mockup */}
          <div className="hidden md:flex justify-center" aria-hidden="true">
            <div className="relative">
              {/* Phone frame */}
              <div className="w-[240px] bg-[#E5DDD5] rounded-[32px] shadow-2xl overflow-hidden border-4 border-white/20">
                {/* Chat header */}
                <div className="bg-[#005432] px-3 py-2.5 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#D4AF37] flex items-center justify-center text-white text-xs font-bold">W</div>
                  <div>
                    <div className="text-white text-xs font-semibold leading-none">Wafir</div>
                    <div className="text-green-300 text-[9px] mt-0.5">online</div>
                  </div>
                </div>
                {/* Messages */}
                <div className="p-2.5 space-y-1.5 min-h-[280px]">
                  {/* Bot message */}
                  <div className="flex justify-start">
                    <div className="bg-white rounded-tl-sm rounded-tr-2xl rounded-bl-2xl rounded-br-2xl px-2.5 py-1.5 max-w-[80%] shadow-sm">
                      <p className="text-[10px] text-gray-800 leading-tight">Assalamualaikum! Saya Wafir 👋</p>
                      <p className="text-[9px] text-gray-400 mt-1 text-right">09:01</p>
                    </div>
                  </div>
                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="bg-[#DCF8C6] rounded-tl-2xl rounded-tr-sm rounded-bl-2xl rounded-br-2xl px-2.5 py-1.5 max-w-[80%]">
                      <p className="text-[10px] text-gray-800 leading-tight">Mau hitung zakat usaha</p>
                      <p className="text-[9px] text-gray-400 mt-1 text-right">09:02 ✓✓</p>
                    </div>
                  </div>
                  {/* Bot message */}
                  <div className="flex justify-start">
                    <div className="bg-white rounded-tl-sm rounded-tr-2xl rounded-bl-2xl rounded-br-2xl px-2.5 py-1.5 max-w-[85%] shadow-sm">
                      <p className="text-[10px] text-gray-800 leading-tight">Yuk kita hitung! 🧮</p>
                      <p className="text-[10px] text-gray-800 leading-tight mt-0.5">Pilih jenisnya:</p>
                      <div className="mt-1.5 space-y-1">
                        <div className="border border-[#006B3F] rounded-full px-2 py-0.5 text-[9px] text-[#006B3F] text-center">💎 Zakat Mal</div>
                        <div className="border border-[#006B3F] rounded-full px-2 py-0.5 text-[9px] text-[#006B3F] text-center">💼 Zakat Penghasilan</div>
                      </div>
                      <p className="text-[9px] text-gray-400 mt-1 text-right">09:02</p>
                    </div>
                  </div>
                  {/* Result preview */}
                  <div className="flex justify-start">
                    <div className="bg-white rounded-tl-sm rounded-tr-2xl rounded-bl-2xl rounded-br-2xl px-2.5 py-1.5 max-w-[85%] shadow-sm">
                      <p className="text-[10px] font-bold text-gray-800">✅ Wajib zakat!</p>
                      <p className="text-[10px] text-[#006B3F] font-semibold">Rp 3.750.000/tahun</p>
                      <p className="text-[9px] text-gray-400 mt-1 text-right">09:03</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-white" aria-label="Statistik">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-center text-2xl font-bold text-[#1A1A1A] mb-2"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            Masalah nyata, solusi konkret
          </h2>
          <p className="text-center text-gray-500 text-sm mb-10">
            Gap yang ingin Wafir tutup
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { stat: '65,5 Juta', label: 'Pelaku UMKM di Indonesia', icon: '🏪', sub: 'Sumber: BPS 2024' },
              { stat: '87%', label: 'Penduduk Indonesia beragama Islam', icon: '🕌', sub: 'Sumber: Sensus Penduduk' },
              { stat: '<10%', label: 'UMKM yang akses pembiayaan syariah', icon: '📉', sub: 'Sumber: OJK 2024' },
            ].map((item) => (
              <div
                key={item.stat}
                className="text-center p-6 rounded-2xl border border-gray-100 hover:border-[#006B3F]/40 hover:shadow-sm transition-all duration-200"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-4xl font-bold text-[#006B3F] mb-1 tabular-nums">{item.stat}</div>
                <div className="text-gray-700 text-sm font-medium mb-1">{item.label}</div>
                <div className="text-gray-400 text-xs">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6 bg-[#FAFAF5]" aria-label="Cara kerja">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-center text-2xl font-bold text-[#1A1A1A] mb-2"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            Cara kerja Wafir
          </h2>
          <p className="text-center text-gray-500 text-sm mb-12">3 langkah, langsung dapat jawaban</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line (desktop) */}
            <div className="hidden md:block absolute top-8 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-px bg-gradient-to-r from-[#006B3F]/30 via-[#D4AF37]/50 to-[#006B3F]/30" />
            {[
              {
                step: '01',
                icon: '💬',
                title: 'Ketik pertanyaanmu',
                desc: 'Tentang pembiayaan, zakat, atau kesiapan syariah usahamu',
              },
              {
                step: '02',
                icon: '🔍',
                title: 'Wafir menganalisis',
                desc: 'Berdasarkan regulasi OJK, Bank Indonesia, dan fatwa DSN-MUI',
              },
              {
                step: '03',
                icon: '✅',
                title: 'Dapat rekomendasi',
                desc: 'Produk konkret, langkah jelas, dan lembaga yang tepat',
              },
            ].map((item) => (
              <div key={item.step} className="text-center relative">
                <div className="w-16 h-16 rounded-2xl bg-[#006B3F] text-white flex items-center justify-center text-2xl mx-auto mb-4 shadow-md">
                  {item.icon}
                </div>
                <div className="text-xs font-bold text-[#D4AF37] tracking-widest mb-1">{item.step}</div>
                <h3 className="font-bold text-[#1A1A1A] mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-white" aria-label="Fitur utama">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-center text-2xl font-bold text-[#1A1A1A] mb-2"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            3 fitur utama
          </h2>
          <p className="text-center text-gray-500 text-sm mb-10">Langsung bisa dicoba</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '💰',
                title: 'Advisory Pembiayaan',
                desc: 'Tanya soal mudharabah, musyarakah, murabahah — dapat penjelasan mana yang cocok dan cara mengajukannya.',
                tag: 'Didukung Claude AI',
                tagColor: 'bg-blue-50 text-blue-700',
              },
              {
                icon: '🧮',
                title: 'Kalkulator ZISWAF',
                desc: 'Hitung zakat mal dan penghasilan secara otomatis. Berdasarkan nisab emas terkini dan aturan BAZNAS.',
                tag: 'Akurat & Real-time',
                tagColor: 'bg-amber-50 text-amber-700',
              },
              {
                icon: '📊',
                title: 'Readiness Scorer',
                desc: 'Jawab 7 pertanyaan, dapat skor kesiapan syariah usahamu beserta rekomendasi langkah konkret.',
                tag: 'Skor 0–100',
                tagColor: 'bg-green-50 text-green-700',
              },
            ].map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-2xl border border-gray-100 hover:border-[#006B3F]/30 hover:shadow-md transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#006B3F]/8 flex items-center justify-center text-2xl mb-4 group-hover:scale-105 transition-transform duration-200">
                  {f.icon}
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{f.desc}</p>
                <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${f.tagColor}`}>
                  {f.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#006B3F] text-white text-center" aria-label="Call to action">
        <div className="max-w-2xl mx-auto">
          <div className="text-4xl mb-4">🤝</div>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            Berlimpah rezeki, halal pasti
          </h2>
          <p className="text-green-100 mb-8 leading-relaxed">
            Grounded pada regulasi OJK dan Bank Indonesia.
            Dirancang khusus untuk UMKM Muslim Indonesia.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-[#b8942f] transition-colors shadow-xl focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#006B3F] [touch-action:manipulation]"
          >
            Mulai Chat Sekarang →
          </Link>
          <p className="mt-4 text-green-300 text-xs">Gratis selamanya · Tidak perlu daftar</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-[#004D2D]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#006B3F] flex items-center justify-center text-[#D4AF37] font-bold text-xs">W</div>
            <span className="text-green-200 font-semibold text-sm">Wafir</span>
          </div>
          <p className="text-green-400 text-xs text-center">
            © 2026 Wafir · Demo Prototype · PIDI DIGDAYA X Hackathon · Bank Indonesia + OJK
          </p>
          <Link href="/demo" className="text-green-300 text-xs hover:text-white transition-colors focus-visible:underline">
            Coba Demo →
          </Link>
        </div>
      </footer>
    </main>
  );
}
