'use client';

import { useState, KeyboardEvent } from 'react';

interface InputBarProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function InputBar({ onSend, disabled }: InputBarProps) {
  const [value, setValue] = useState('');

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex items-end gap-2 px-3 py-2 bg-[#F0F0F0] border-t border-gray-200">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ketik pesan…"
        disabled={disabled}
        autoComplete="off"
        rows={1}
        className="
          flex-1 resize-none rounded-2xl px-4 py-2.5 text-sm bg-white
          border-none outline-none max-h-32 overflow-y-auto
          focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-1
          disabled:opacity-50 text-[#1A1A1A] placeholder-gray-400
        "
        style={{ lineHeight: '1.4' }}
      />
      <button
        onClick={handleSend}
        disabled={!value.trim() || disabled}
        aria-label="Kirim pesan"
        className="
          w-10 h-10 rounded-full bg-[#006B3F] text-white flex items-center justify-center
          disabled:opacity-40 hover:bg-[#005432] transition-colors duration-150 flex-shrink-0
          focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-2
          [touch-action:manipulation]
        "
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      </button>
    </div>
  );
}
