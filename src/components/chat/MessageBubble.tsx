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

function formatContent(content: string) {
  // Convert *bold* to <strong>
  const parts = content.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return <strong key={i}>{part.slice(1, -1)}</strong>;
    }
    return part;
  });
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-1`}>
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div
          className={`
            px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap break-words
            ${isUser
              ? 'bg-[#DCF8C6] text-[#1A1A1A] rounded-tl-2xl rounded-tr-sm rounded-bl-2xl rounded-br-2xl'
              : 'bg-white text-[#1A1A1A] rounded-tl-sm rounded-tr-2xl rounded-bl-2xl rounded-br-2xl shadow-sm'
            }
          `}
        >
          {formatContent(message.content)}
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
