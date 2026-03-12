'use client';

interface QuickReplyProps {
  options: { label: string; value: string }[];
  onSelect: (value: string) => void;
}

export function QuickReply({ options, onSelect }: QuickReplyProps) {
  return (
    <div className="flex flex-wrap gap-2 mt-2 mb-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSelect(opt.value)}
          className="
            px-3 py-1.5 text-sm rounded-full border border-[#006B3F] text-[#006B3F]
            bg-white hover:bg-[#006B3F] hover:text-white
            transition-colors duration-150 font-medium
          "
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
