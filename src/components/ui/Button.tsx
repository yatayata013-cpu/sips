import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#D4A853] text-[#0D0D0D] border border-[#D4A853] hover:bg-[#E8C97A] hover:border-[#E8C97A] active:bg-[#C09640]",
  ghost:
    "bg-transparent text-[#D4A853] border border-[#D4A853] hover:bg-[#D4A853]/10 active:bg-[#D4A853]/20",
  danger:
    "bg-transparent text-red-400 border border-red-500 hover:bg-red-500/10 active:bg-red-500/20",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-sm tracking-wide",
  md: "px-6 py-3 text-base tracking-wider",
  lg: "px-10 py-4 text-lg tracking-widest",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center rounded-full font-light transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]/50 disabled:opacity-40 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}
