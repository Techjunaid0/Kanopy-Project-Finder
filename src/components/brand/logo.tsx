import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-emerald-500" />
        <path
          d="M5.5 17a10.5 10.5 0 0 1 21 0c-1.8-1.7-5.2-1.7-7 0-1.8-1.7-5.2-1.7-7 0-1.8-1.7-5.2-1.7-7 0Z"
          fill="white"
        />
        <path d="M16 16v9.5" stroke="white" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
      <span className="leading-tight">
        <span className="block text-base font-semibold tracking-tight">Kanopy</span>
        <span className="block text-xs opacity-75">Project Finder</span>
      </span>
    </span>
  );
}
