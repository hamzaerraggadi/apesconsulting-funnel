import Image from "next/image";
import { SITE } from "@/lib/site";
import { STEP_LABELS } from "../content";

interface FunnelHeaderProps {
  step: number;
  /** Highest step the visitor has reached. Only steps up to this one are clickable. */
  maxStep: number;
  onNavigate: (step: number) => void;
}

export const FunnelHeader = ({ step, maxStep, onNavigate }: FunnelHeaderProps) => (
  <header className="sticky top-0 z-20 border-b border-border bg-white/85 backdrop-blur-md">
    <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-[22px] py-3.5">
      <Image
        src={SITE.logo}
        alt={SITE.name}
        width={747}
        height={289}
        priority
        className="h-[34px] w-auto"
      />
      <nav aria-label="Étapes" className="flex items-center gap-1.5">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const isActive = n === step;
          const isDone = n < step;
          const reachable = n <= maxStep;
          const dot = isActive
            ? "bg-sky border-sky text-white"
            : isDone
              ? "bg-teal border-teal text-white"
              : "bg-white border-[#D8E0E5] text-[#A9B4BD]";
          const text = isActive ? "text-navy" : isDone ? "text-[#3A8FA8]" : "text-[#A9B4BD]";
          return (
            <button
              key={label}
              type="button"
              onClick={() => onNavigate(n)}
              disabled={!reachable}
              aria-current={isActive ? "step" : undefined}
              className="flex items-center gap-1.5 enabled:cursor-pointer"
            >
              <span
                className={`inline-flex size-[26px] items-center justify-center rounded-full border-2 font-display text-xs font-bold transition-all duration-200 ${dot}`}
              >
                {n}
              </span>
              {/* On phones only the current step keeps its label, so four steps fit. */}
              <span
                className={`text-[12.5px] font-semibold ${text} ${isActive ? "max-[420px]:hidden" : "hidden md:inline"}`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
    <div className="h-[3px] bg-border">
      <div
        className="h-full bg-linear-to-r from-sky via-teal to-mint transition-[width] duration-400 ease-out"
        style={{ width: `${((step - 1) / (STEP_LABELS.length - 1)) * 100}%` }}
      />
    </div>
  </header>
);
