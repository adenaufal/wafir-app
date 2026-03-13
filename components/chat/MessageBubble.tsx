'use client';

import { Message } from '@/types';

interface MessageBubbleProps {
  message: Message;
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function formatInline(text: string) {
  // Handle **bold** and *bold*
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <strong key={i}>{part.slice(1, -1)}</strong>;
    }
    return part;
  });
}

function formatContent(content: string) {
  // Split into paragraphs by double newline
  const paragraphs = content.split(/\n\n+/);

  return paragraphs.map((para, pIdx) => {
    const lines = para.split('\n');

    // Check if all lines are bullet points
    const isBulletList = lines.every((l) => /^[-•*]\s/.test(l.trim()));
    const isNumberedList = lines.every((l) => /^\d+\.\s/.test(l.trim()));

    if (isBulletList) {
      return (
        <ul key={pIdx} className="list-none space-y-0.5 mt-1 first:mt-0">
          {lines.map((line, i) => (
            <li key={i} className="flex gap-1.5">
              <span className="text-[#006B3F] mt-px">•</span>
              <span>{formatInline(line.replace(/^[-•*]\s/, ''))}</span>
            </li>
          ))}
        </ul>
      );
    }

    if (isNumberedList) {
      return (
        <ol key={pIdx} className="list-none space-y-0.5 mt-1 first:mt-0">
          {lines.map((line, i) => (
            <li key={i} className="flex gap-1.5">
              <span className="text-[#006B3F] font-semibold min-w-[1rem]">{i + 1}.</span>
              <span>{formatInline(line.replace(/^\d+\.\s/, ''))}</span>
            </li>
          ))}
        </ol>
      );
    }

    // Mixed lines — render with line breaks
    return (
      <p key={pIdx} className="mt-1 first:mt-0">
        {lines.map((line, i) => (
          <span key={i}>
            {formatInline(line)}
            {i < lines.length - 1 && <br />}
          </span>
        ))}
      </p>
    );
  });
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-1`}>
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div
          className={`
            px-3 py-2 text-sm leading-relaxed break-words
            ${isUser
              ? 'bg-[#DCF8C6] text-[#1A1A1A] rounded-tl-2xl rounded-tr-sm rounded-bl-2xl rounded-br-2xl'
              : 'bg-white text-[#1A1A1A] rounded-tl-sm rounded-tr-2xl rounded-bl-2xl rounded-br-2xl shadow-sm'
            }
          `}
        >
          {isUser ? message.content : formatContent(message.content)}
        </div>
        <span className="text-[10px] text-gray-400 mt-0.5 px-1">
          {formatTime(message.timestamp)}
          {isUser && (
            <span className="ml-1 text-[#34B7F1]">✓✓</span>
          )}
        </span>
      </div>
    </div>
  );
}
