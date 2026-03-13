'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Message } from '@/types';
import { MessageBubble } from '@/components/chat/MessageBubble';
import { QuickReply } from '@/components/chat/QuickReply';
import { InputBar } from '@/components/chat/InputBar';
import { ZiswafCalculator } from '@/components/ziswaf/ZiswafCalculator';
import { questions, hitungReadiness, formatReadinessOutput } from '@/lib/readiness';
import { detectIntent } from '@/lib/intent';

type ChatState =
  | 'idle'
  | 'ziswaf-type'
  | 'ziswaf-mal'
  | 'ziswaf-penghasilan'
  | 'ziswaf-infaq'
  | 'readiness'
  | 'readiness-answering';

interface UIMessage {
  message: Message;
  quickReplies?: { label: string; value: string }[];
  ziswafForm?: 'zakat_mal' | 'zakat_penghasilan' | 'infaq';
}

const WELCOME_MESSAGE: UIMessage = {
  message: {
    id: 'welcome',
    role: 'assistant',
    content: 'Assalamualaikum! Saya Wafir 👋\n\nSaya siap bantu usahamu lebih berkah dan sesuai syariah. Ada yang bisa saya bantu hari ini?',
    timestamp: new Date(),
  },
  quickReplies: [
    { label: '💰 Advisory Pembiayaan', value: 'advisory' },
    { label: '🧮 Hitung ZISWAF', value: 'ziswaf' },
    { label: '📊 Cek Kesiapan Syariah', value: 'readiness' },
  ],
};

export default function DemoPage() {
  const [uiMessages, setUiMessages] = useState<UIMessage[]>([WELCOME_MESSAGE]);
  const [chatState, setChatState] = useState<ChatState>('idle');
  const [readinessIndex, setReadinessIndex] = useState(0);
  const [readinessAnswers, setReadinessAnswers] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [uiMessages]);

  function addBotMessage(content: string, quickReplies?: { label: string; value: string }[], ziswafForm?: 'zakat_mal' | 'zakat_penghasilan' | 'infaq') {
    const msg: UIMessage = {
      message: {
        id: Date.now().toString(),
        role: 'assistant',
        content,
        timestamp: new Date(),
      },
      quickReplies,
      ziswafForm,
    };
    setUiMessages((prev) => [...prev, msg]);
  }

  function addUserMessage(content: string) {
    const msg: UIMessage = {
      message: {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: new Date(),
      },
    };
    setUiMessages((prev) => [...prev, msg]);
  }

  async function sendToAI(userText: string) {
    // Build messages array from chat history
    const chatMessages = uiMessages
      .filter((m) => m.message.role === 'user' || m.message.role === 'assistant')
      .map((m) => ({ role: m.message.role, content: m.message.content }));
    chatMessages.push({ role: 'user', content: userText });

    setIsLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatMessages }),
      });
      const data = await res.json();
      if (data.reply) {
        addBotMessage(data.reply);
      } else {
        addBotMessage('Maaf, ada gangguan sementara. Coba lagi ya 🙏');
      }
    } catch {
      addBotMessage('Maaf, ada gangguan koneksi. Coba lagi ya 🙏');
    } finally {
      setIsLoading(false);
    }
  }

  function handleQuickReply(value: string) {
    if (value === 'advisory') {
      addUserMessage('💰 Advisory Pembiayaan');
      addBotMessage(
        'Tentu! Saya siap bantu kamu cari produk pembiayaan syariah yang tepat untuk usahamu.\n\nCeritakan dulu — usahamu bergerak di bidang apa, dan berapa kebutuhan pembiayaannya? 😊'
      );
      setChatState('idle');
    } else if (value === 'ziswaf') {
      addUserMessage('🧮 Hitung ZISWAF');
      addBotMessage('Yuk, kita hitung bersama! Pilih jenis yang mau dihitung:', [
        { label: '💎 Zakat Mal', value: 'zakat_mal' },
        { label: '💼 Zakat Penghasilan', value: 'zakat_penghasilan' },
        { label: '🤲 Infaq/Shadaqah', value: 'infaq' },
      ]);
      setChatState('ziswaf-type');
    } else if (value === 'readiness') {
      addUserMessage('📊 Cek Kesiapan Syariah');
      addBotMessage(
        'Saya akan tanya 7 pertanyaan singkat untuk menilai kesiapanmu mengakses pembiayaan syariah. Siap? 😊',
        [{ label: 'Mulai Sekarang', value: 'start-readiness' }]
      );
      setChatState('readiness');
    } else if (value === 'start-readiness') {
      addUserMessage('Mulai Sekarang');
      setReadinessIndex(0);
      setReadinessAnswers({});
      const q = questions[0];
      addBotMessage(
        `*Pertanyaan 1 dari ${questions.length}*\n\n${q.text}`,
        q.options.map((opt, i) => ({ label: opt, value: `readiness-${i}` }))
      );
      setChatState('readiness-answering');
    } else if (value === 'zakat_mal' || value === 'zakat_penghasilan' || value === 'infaq') {
      const labels: Record<string, string> = {
        zakat_mal: '💎 Zakat Mal',
        zakat_penghasilan: '💼 Zakat Penghasilan',
        infaq: '🤲 Infaq/Shadaqah',
      };
      addUserMessage(labels[value]);

      if (value === 'infaq') {
        // Handle infaq directly without form
        handleZiswafResult('💚 *Infaq & Shadaqah*\n\nInfaq tidak terikat nisab atau haul — kamu bebas berinfaq berapa pun dan kapan pun sesuai kemampuan.\n\nBeberapa lembaga terpercaya: BAZNAS, Dompet Dhuafa, Yatim Mandiri, Rumah Zakat.\n\nSemoga berkah usahamu! 🤲');
      } else {
        const instructions: Record<string, string> = {
          zakat_mal: 'Masukkan total aset dan hutang usahamu ya:',
          zakat_penghasilan: 'Masukkan penghasilan dan pengeluaran bulananmu:',
        };
        addBotMessage(instructions[value], undefined, value as 'zakat_mal' | 'zakat_penghasilan');
        setChatState(`ziswaf-${value}` as ChatState);
      }
    } else if (value.startsWith('readiness-')) {
      const optionIndex = parseInt(value.split('-')[1]);
      const q = questions[readinessIndex];
      addUserMessage(q.options[optionIndex]);

      const score = q.scores[optionIndex];
      const newAnswers = { ...readinessAnswers, [q.id]: score };
      setReadinessAnswers(newAnswers);

      const nextIndex = readinessIndex + 1;
      if (nextIndex < questions.length) {
        setReadinessIndex(nextIndex);
        const nextQ = questions[nextIndex];
        addBotMessage(
          `*Pertanyaan ${nextIndex + 1} dari ${questions.length}*\n\n${nextQ.text}`,
          nextQ.options.map((opt, i) => ({ label: opt, value: `readiness-${i}` }))
        );
      } else {
        const result = hitungReadiness(newAnswers);
        const output = formatReadinessOutput(result);
        addBotMessage(output);
        setChatState('idle');
      }
    }
  }

  function handleZiswafResult(formattedOutput: string) {
    addBotMessage(formattedOutput);
    setChatState('idle');
  }

  async function handleSend(text: string) {
    addUserMessage(text);

    const intent = detectIntent(text);

    if (intent === 'ziswaf' && chatState === 'idle') {
      addBotMessage('Yuk, kita hitung bersama! Pilih jenis yang mau dihitung:', [
        { label: '💎 Zakat Mal', value: 'zakat_mal' },
        { label: '💼 Zakat Penghasilan', value: 'zakat_penghasilan' },
        { label: '🤲 Infaq/Shadaqah', value: 'infaq' },
      ]);
      setChatState('ziswaf-type');
    } else if (intent === 'readiness' && chatState === 'idle') {
      addBotMessage(
        'Saya akan tanya 7 pertanyaan singkat untuk menilai kesiapanmu. Siap? 😊',
        [{ label: 'Mulai Sekarang', value: 'start-readiness' }]
      );
      setChatState('readiness');
    } else {
      await sendToAI(text);
    }
  }

  return (
    <div className="min-h-screen bg-[#E5DDD5] flex items-center justify-center p-4">
      {/* WhatsApp-style container */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col" style={{ height: '85dvh' }}>
        {/* Header */}
        <div className="bg-[#006B3F] px-4 py-3 flex items-center gap-3 flex-shrink-0">
          <Link
            href="/"
            className="text-white/70 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-white rounded [touch-action:manipulation]"
            aria-label="Kembali ke beranda"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </Link>
          <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
            W
          </div>
          <div>
            <div className="text-white font-semibold text-base leading-tight">Wafir</div>
            <div className="text-green-200 text-xs">Penasihat syariah • Online</div>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-300 motion-safe:animate-pulse"></div>
          </div>
        </div>

        {/* Chat area */}
        <div
          className="flex-1 overflow-y-auto px-3 py-4"
          style={{ background: '#E5DDD5' }}
          aria-live="polite"
          aria-label="Riwayat percakapan"
          role="log"
        >
          {uiMessages.map((ui, idx) => (
            <div key={ui.message.id + idx}>
              <MessageBubble message={ui.message} />
              {ui.quickReplies && (
                <div className={`flex ${ui.message.role === 'user' ? 'justify-end' : 'justify-start'} mb-2`}>
                  <QuickReply
                    options={ui.quickReplies}
                    onSelect={handleQuickReply}
                  />
                </div>
              )}
              {ui.ziswafForm && (
                <div className="mb-2">
                  <ZiswafCalculator
                    type={ui.ziswafForm}
                    onResult={handleZiswafResult}
                  />
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex justify-start mb-2">
              <div className="bg-white rounded-2xl px-4 py-3 shadow-sm flex gap-1 items-center">
                <span className="sr-only">Wafir sedang mengetik…</span>
                <div className="w-2 h-2 rounded-full bg-gray-400 motion-safe:animate-bounce" style={{ animationDelay: '0ms' }} aria-hidden="true" />
                <div className="w-2 h-2 rounded-full bg-gray-400 motion-safe:animate-bounce" style={{ animationDelay: '150ms' }} aria-hidden="true" />
                <div className="w-2 h-2 rounded-full bg-gray-400 motion-safe:animate-bounce" style={{ animationDelay: '300ms' }} aria-hidden="true" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input bar */}
        <div className="flex-shrink-0">
          <InputBar onSend={handleSend} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
}
