import { NextRequest, NextResponse } from 'next/server';
import { WAFIR_SYSTEM_PROMPT } from '@/lib/syariah-knowledge';

const BASE_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com';
const API_KEY = process.env.OPENAI_API_KEY!;
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages' }, { status: 400 });
    }

    const response = await fetch(`${BASE_URL}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1024,
        messages: [
          { role: 'system', content: WAFIR_SYSTEM_PROMPT },
          ...messages.map((m: { role: string; content: string }) => ({
            role: m.role as 'user' | 'assistant',
            content: m.content,
          })),
        ],
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('API error:', response.status, text);
      return NextResponse.json(
        { error: 'Maaf, ada gangguan sementara. Coba lagi ya 🙏' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) {
      return NextResponse.json({ error: 'Unexpected response type' }, { status: 500 });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Maaf, ada gangguan koneksi. Coba lagi ya 🙏' },
      { status: 500 }
    );
  }
}
