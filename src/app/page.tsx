import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF5] font-sans">
      {/* Hero */}
      <section className="bg-[#006B3F] text-white">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          {/* Logo */}
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#D4AF37] flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              W
            </div>
            <span className="text-3xl font-bold tracking-tight">Wafir</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Penasihat syariah,<br />
            <span className="text-[#D4AF37]">semudah chat</span>
          </h1>
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
            65,5 juta UMKM, sekarang punya penasihat syariah sendiri.
            Tanpa download. Tanpa registrasi. Cukup chat.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#b8942f] transition-colors shadow-lg"
          >
            Coba Demo →
          </Link>
        </div>
      </section>

      {/* Problem: Stats */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl font-bold text-[#1A1A1A] mb-10">
            Masalah yang nyata, solusi yang tepat
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { stat: '65,5 Juta', label: 'Pelaku UMKM di Indonesia', icon: '🏪' },
              { stat: '87%', label: 'Muslim, tapi kurang akses layanan syariah', icon: '🕌' },
              { stat: '<10%', label: 'Yang pakai pembiayaan syariah', icon: '📉' },
            ].map((item) => (
              <div key={item.stat} className="text-center p-6 rounded-2xl border border-gray-100 hover:border-[#006B3F] transition-colors">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-3xl font-bold text-[#006B3F] mb-2">{item.stat}</div>
                <div className="text-gray-500 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6 bg-[#FAFAF5]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl font-bold text-[#1A1A1A] mb-10">Semudah 3 langkah</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                icon: '💬',
                title: 'Chat',
                desc: 'Ketik pertanyaanmu — tentang pembiayaan, zakat, atau kesiapan syariah usahamu',
              },
              {
                step: '2',
                icon: '🔍',
                title: 'Analisis',
                desc: 'Wafir menganalisis kebutuhanmu berdasarkan regulasi OJK dan Bank Indonesia',
              },
              {
                step: '3',
                icon: '✅',
                title: 'Jawaban',
                desc: 'Dapat rekomendasi konkret — produk, langkah, dan lembaga yang tepat',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#006B3F] text-white flex items-center justify-center text-2xl mx-auto mb-4 shadow-md">
                  {item.icon}
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl font-bold text-[#1A1A1A] mb-10">Apa yang bisa Wafir bantu?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '💰',
                title: 'Advisory Pembiayaan',
                desc: 'Tanya soal mudharabah, musyarakah, murabahah — Wafir jelaskan mana yang cocok untuk usahamu dan bagaimana cara mengajukannya.',
                color: '#006B3F',
              },
              {
                icon: '🧮',
                title: 'Kalkulator ZISWAF',
                desc: 'Hitung zakat mal, zakat penghasilan, dan panduan infaq. Grounded pada nisab emas terkini dan aturan BAZNAS.',
                color: '#D4AF37',
              },
              {
                icon: '📊',
                title: 'Syariah Readiness Scorer',
                desc: 'Jawab 7 pertanyaan, dapat skor kesiapan syariah usahamu beserta rekomendasi langkah konkret.',
                color: '#006B3F',
              },
            ].map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${f.color}15` }}
                >
                  {f.icon}
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#006B3F] text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Berlimpah rezeki, halal pasti</h2>
          <p className="text-green-100 mb-8">
            Grounded pada regulasi OJK dan Bank Indonesia.
            Dirancang khusus untuk UMKM Muslim Indonesia.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-[#b8942f] transition-colors shadow-lg"
          >
            Coba Wafir Sekarang →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-[#004D2D] text-green-200 text-center text-sm">
        <p>© 2026 Wafir · Demo Prototype · PIDI DIGDAYA X Hackathon by Bank Indonesia + OJK</p>
      </footer>
    </main>
  );
}
