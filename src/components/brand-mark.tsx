import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("size-10 shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="17" fill="#1F3D2C" />
      <path
        d="M16 46V19l16 17 16-17v27"
        fill="none"
        stroke="#F7F3EA"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="16" r="5" fill="#B45F3C" />
    </svg>
  );
}
