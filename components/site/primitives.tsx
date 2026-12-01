import { cn } from "@/lib/utils";

/** Pavement-style directional arrow: square shaft, mitred head. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 16"
      aria-hidden="true"
      className={cn("h-4 w-7 flex-none", className)}
      fill="currentColor"
    >
      <path d="M0 6h17V0l11 8-11 8v-6H0z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 flex-none">
        <rect width="32" height="32" fill="#151515" />
        <path d="M-4 30 16-2h7L3 30zM12 30 32-2h7L19 30z" fill="#FACC15" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.65rem] font-extrabold tracking-[0.02em] uppercase">
          Razworx
        </span>
        <span className="mt-0.5 text-[0.58rem] font-bold tracking-[0.42em] uppercase opacity-70">
          Striping
        </span>
      </span>
    </span>
  );
}

const PHOTOS = {
  "aerial-lot-island": { widths: [640, 1024, 1600, 2048], w: 2048, h: 1321 },
  "aerial-retail-lot": { widths: [640, 1024, 1408], w: 1408, h: 768 },
  "striping-crew": { widths: [640, 781], w: 781, h: 385 },
  "warehouse-striping": { widths: [640, 1024, 1600, 2016], w: 2016, h: 1512 },
  "ada-stall": { widths: [640, 1024, 1600, 2000], w: 2000, h: 1329 },
} as const;

export type PhotoName = keyof typeof PHOTOS;

export function photoSrcSet(name: PhotoName) {
  return PHOTOS[name].widths
    .map((w) => `/images/${name}-${w}.webp ${w}w`)
    .join(", ");
}

export function Photo({
  name,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
}: {
  name: PhotoName;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const p = PHOTOS[name];
  return (
    <div className={cn("relative overflow-hidden bg-asphalt", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${name}-${p.widths[Math.min(1, p.widths.length - 1)]}.webp`}
        srcSet={photoSrcSet(name)}
        sizes={sizes}
        width={p.w}
        height={p.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn("absolute inset-0 size-full object-cover", imgClassName)}
      />
    </div>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}
