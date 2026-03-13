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
          type="button"
          onClick={() => onSelect(opt.value)}
          className="
            px-3 py-1.5 text-sm rounded-full border border-[#006B3F] text-[#006B3F]
            bg-white hover:bg-[#006B3F] hover:text-white
            transition duration-150 font-medium
            focus-visible:ring-2 focus-visible:ring-[#006B3F] focus-visible:ring-offset-1
            [touch-action:manipulation]
          "
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
