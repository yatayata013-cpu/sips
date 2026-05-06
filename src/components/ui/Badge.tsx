import { HydrationLabel } from "@/types";

interface BadgeProps {
  label: HydrationLabel;
  className?: string;
}

const labelStyles: Record<HydrationLabel, string> = {
  "Good Sips":
    "border-[#7EC8E3] text-[#7EC8E3]",
  "Stay Hydrated":
    "border-[#D4A853] text-[#D4A853]",
  "Hydrate More":
    "border-red-400 text-red-400",
};

export default function Badge({ label, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-light tracking-widest uppercase",
        labelStyles[label],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </span>
  );
}
