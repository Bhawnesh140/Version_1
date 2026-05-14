type Props = { className?: string; size?: "sm" | "md" | "lg" | "xl" };

export function Logo({ className = "", size = "md" }: Props) {
  const sizes = {
    sm: { t: "text-3xl", rest: "text-lg", gap: "gap-1" },
    md: { t: "text-5xl", rest: "text-2xl", gap: "gap-2" },
    lg: { t: "text-7xl", rest: "text-3xl", gap: "gap-3" },
    xl: { t: "text-[10rem] md:text-[14rem]", rest: "text-5xl md:text-7xl", gap: "gap-4 md:gap-6" },
  }[size];

  return (
    <div className={`inline-flex items-end ${sizes.gap} ${className}`}>
      <span
        className={`font-deva ${sizes.t} leading-none text-[color:var(--gold)] relative`}
        style={{ textShadow: "0 2px 24px oklch(0.66 0.1 70 / 0.35)" }}
      >
        त
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[color:var(--gold)] opacity-60 animate-ember" />
      </span>
      <span className={`font-display ${sizes.rest} tracking-[0.35em] text-[color:var(--paper)] pb-1`}>
        anmayee
      </span>
    </div>
  );
}
