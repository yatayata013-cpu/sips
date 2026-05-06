"use client";

import { useHydration } from "@/hooks/useHydration";
import Badge from "@/components/ui/Badge";

export default function HydrationScore() {
  const { alcoholCount, waterCount, label } = useHydration();

  return (
    <div className="flex items-center gap-6">
      {/* Counts row */}
      <div className="flex items-baseline gap-4">
        {/* Alcohol */}
        <div className="flex flex-col items-center gap-0.5">
          <span className="text-2xl font-light tabular-nums text-[#D4A853]">
            {alcoholCount}
          </span>
          <span className="text-[10px] tracking-widest text-[#888888] uppercase">
            alcohol
          </span>
        </div>

        {/* Divider */}
        <span className="text-[#888888] text-lg font-extralight select-none">
          ·
        </span>

        {/* Water */}
        <div className="flex flex-col items-center gap-0.5">
          <span className="text-2xl font-light tabular-nums text-[#7EC8E3]">
            {waterCount}
          </span>
          <span className="text-[10px] tracking-widest text-[#888888] uppercase">
            water
          </span>
        </div>
      </div>

      {/* Badge */}
      <Badge label={label} />
    </div>
  );
}
