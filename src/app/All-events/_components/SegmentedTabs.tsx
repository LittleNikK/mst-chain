"use client";

export interface TabOption<T extends string> {
  value: T;
  label: string;
  count: number;
}

interface SegmentedTabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** "split" → `All 4` (separate count), "inline" → `All (4)` */
  countStyle?: "split" | "inline";
  ariaLabel: string;
  className?: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  countStyle = "split",
  ariaLabel,
  className = "",
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex max-w-full items-center rounded-full border p-1 whitespace-nowrap bg-white border-[#131314]/12 dark:bg-[#0B0D12] dark:border-white/12 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] min-[380px]:px-3.5 min-[380px]:text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35] ${
              active
                ? "bg-[#e22b35] text-white shadow-xs"
                : "text-[#6B7280] hover:text-[#131314] dark:text-[#9AA3A6] dark:hover:text-white"
            }`}
          >
            {countStyle === "inline" ? (
              <span>
                {opt.label} ({opt.count})
              </span>
            ) : (
              <>
                <span>{opt.label}</span>
                <span
                  className={`text-[11px] ${
                    active ? "text-white/85" : "text-[#9CA3AF] dark:text-[#9AA3A6]"
                  }`}
                >
                  {opt.count}
                </span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}
