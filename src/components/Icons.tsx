/**
 * Bespoke heirloom monogram and single-weight mauve-lilac line-art illustrations
 * matching the Regency Garden Estate editorial stationery design language.
 */

/* eslint-disable @next/next/no-img-element */

export function CoupleMonogram({
  className = "",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "mauve";
}) {
  return (
    <img
      src={variant === "mauve" ? "/art/sk-logo-mauve.webp" : "/art/sk-logo-white.webp"}
      alt="Sanjay and Krisha monogram"
      className={`monogram-logo ${variant === "mauve" ? "is-mauve" : ""} ${className}`}
      width={640}
      height={563}
    />
  );
}

/** Delicate mandap / floral garden pavilion hairline illustration */
export function RitualPavilionIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 88"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* Kalash finial */}
      <path d="M44 10v6" />
      <circle cx="44" cy="18.5" r="2.2" />
      {/* Scalloped pavilion dome */}
      <path d="M23 36c3-10 12-15 21-15.5C53 21 62 26 65 36" />
      <path d="M21 36h46" />
      <path d="M23 36c5 3.8 11 3.8 14 0c4.5 3.8 9.5 3.8 14 0c3 3.8 9 3.8 14 0" />
      {/* Floral toran garlands under canopy */}
      <path d="M28 40c5 4 11 4 16 0c5 4 11 4 16 0" />
      <circle cx="36" cy="43.5" r="1.2" />
      <circle cx="44" cy="42" r="1.4" />
      <circle cx="52" cy="43.5" r="1.2" />
      {/* Pillars */}
      <path d="M27 39v32" />
      <path d="M31 40v31" />
      <path d="M57 40v31" />
      <path d="M61 39v32" />
      {/* Central arched doorway & sacred kalash / flame */}
      <path d="M37 71V53c0-4.5 3.2-8 7-8s7 3.5 7 8v18" />
      <path d="M44 62c-1.8 0-3-1.4-3-3c0-2 3-5.2 3-5.2s3 3.2 3 5.2c0 1.6-1.2 3-3 3Z" />
      {/* Steps & garden side sprigs */}
      <path d="M18 71h52" />
      <path d="M14 75h60" />
      <path d="M21 71c-2-3.5-2-7 0-10" />
      <path d="M67 71c2-3.5 2-7 0-10" />
    </svg>
  );
}

/** Pair of delicate satin bow-tied evening slippers (matches What To Wear motif) */
export function RibbonHeelsIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 88"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* Left shoe (higher/further) */}
      <path d="M24 38c3 8 8 15 17 19c4.5 2 9.5 1.8 11.5-.4c1.2-1.4-.4-3.6-4.2-4.6c-6.5-1.8-12-9-15.3-16.5" />
      <path d="M24 38l-1.5 19" />
      <path d="M22.5 57h2.5l1.2-12" />
      <path d="M28 45c4.5 1.5 9.5-1.2 12-5" />
      {/* Left ankle ribbon & bow */}
      <path d="M26 37c-2.5-2-5.2-1-4.8 1.2c.4 1.8 3.2 1.8 4.8-1.2Z" />
      <path d="M26 37c2.8-2 5.4-1 4.8 1.4c-.5 1.8-3.4 1.6-4.8-1.4Z" />
      <path d="M25.5 38.5l-3.5 6" />
      {/* Right foreground slipper */}
      <path d="M38 49c3.5 8 9.2 15.8 18.8 19.6c4.8 1.8 10 1.4 11.8-.8c1.2-1.4-.6-3.8-4.5-4.8c-6.5-1.7-12.5-9.2-16-16.5" />
      <path d="M38 49l-1.6 19.5" />
      <path d="M36.4 68.5h2.6l1.3-12.5" />
      <path d="M42.5 56c4.8 1.6 9.8-1.2 12.2-5.2" />
      {/* Right ankle ribbon & bow */}
      <path d="M40.5 47.5c-2.6-2.2-5.5-1.1-5 1.3c.5 2 3.5 1.9 5-1.3Z" />
      <path d="M40.5 47.5c2.9-2.1 5.6-1 5 1.4c-.5 1.9-3.5 1.7-5-1.4Z" />
      <path d="M40.2 49l-3.8 6.4" />
      <path d="M41.5 49l3.2 5.4" />
    </svg>
  );
}

/** Graceful dancing couple fine-line illustration (matches Reception motif) */
export function DancingCoupleIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 88"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* Raised clasped hand */}
      <path d="M35 23l6.5-8.5l7 7.5" />
      {/* Bride head & chignon hair bun */}
      <circle cx="31.5" cy="24.5" r="4" />
      <circle cx="27" cy="24.5" r="1.8" />
      {/* Bride torso & flowing lehenga skirt */}
      <path d="M30 29l-2 10l6.5 1.5l1.5-10" />
      <path d="M27.5 39c-5.5 7.5-9.2 16-8.5 24.5c4.5 2 10.5 2.5 16.5 2c5.5-.4 10-1.6 13-3.4c-3-8.5-7.5-16.5-13.5-21.5" />
      <path d="M26 49c-1.8 5-2.8 10.2-2.6 15.2" />
      <path d="M33 48c-.2 5.6.2 11.4 1.2 16.5" />
      <path d="M38.5 46.5c2 5.5 3.6 11 4.4 15.8" />
      {/* Bride arm reaching groom shoulder */}
      <path d="M35 31c4.5 0 9-1.5 12-4.5" />
      {/* Bride trailing slipper */}
      <path d="M24 65l-1.5 7" />
      <path d="M38 65.5l1.2 6.8" />
      {/* Groom head */}
      <circle cx="54" cy="21" r="4.2" />
      <path d="M51 17.5c2-1.8 5.8-1.5 7 1.2" />
      {/* Groom bandhgala jacket */}
      <path d="M50 26.5l-1.5 19l11.5 1l1.5-18.5c-2.5-2-8-2.5-11.5-1.5Z" />
      <path d="M55 26.5v19.5" />
      {/* Groom arm guiding bride */}
      <path d="M49 28l-6.5-6.5" />
      <path d="M60.5 29c2.5 5 1 11-4.5 13.5" />
      {/* Groom trousers & shoes */}
      <path d="M50 46l-2.2 25.5" />
      <path d="M55 46.5l1.2 25.2" />
      <path d="M59.5 46.5l-1.5 25" />
      <path d="M45 71.5h3.5" />
      <path d="M56 71.8h4.5" />
    </svg>
  );
}

/** Front-view classic vintage wedding estate car (matches Parking motif) */
export function VintageCarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 88"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* Cab roof & split windshield */}
      <path d="M27 33c1.5-7 7-10.5 17-10.5S59.5 26 61 33" />
      <path d="M29 33h30" />
      <path d="M44 22.8V33" />
      {/* Hood & radiator grille */}
      <path d="M25 36l2-3h34l2 3" />
      <path d="M36 33v23" />
      <path d="M52 33v23" />
      <path d="M36 35h16v21H36Z" />
      <path d="M40 37v17" />
      <path d="M44 37v17" />
      <path d="M48 37v17" />
      {/* Sweeping vintage mudguards / fenders */}
      <path d="M36 42c-9 0-16.5 3.5-18 11.5v5.5h8" />
      <path d="M52 42c9 0 16.5 3.5 18 11.5v5.5h-8" />
      {/* Side wing mirrors */}
      <path d="M26 35l-4-2.5" />
      <circle cx="20.5" cy="31.5" r="2" />
      <path d="M62 35l4-2.5" />
      <circle cx="67.5" cy="31.5" r="2" />
      {/* Round headlamps */}
      <circle cx="26.5" cy="46.5" r="4.5" />
      <circle cx="26.5" cy="46.5" r="2.2" />
      <circle cx="61.5" cy="46.5" r="4.5" />
      <circle cx="61.5" cy="46.5" r="2.2" />
      {/* Chrome front bumper */}
      <rect x="17" y="57.5" width="54" height="3.8" rx="1.9" />
      <path d="M34 56v6.5" />
      <path d="M54 56v6.5" />
      {/* Front tires beneath fenders */}
      <path d="M20 61.3v6c0 1.4 1.2 2.4 2.8 2.4h3.4c1.6 0 2.8-1 2.8-2.4v-6" />
      <path d="M59 61.3v6c0 1.4 1.2 2.4 2.8 2.4h3.4c1.6 0 2.8-1 2.8-2.4v-6" />
    </svg>
  );
}

/** Pair of clinking champagne glasses tied with a silk bow (matches Plus Ones motif) */
export function ToastingGlassesIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 88"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* Delicate sparkle stars */}
      <path d="M44 13v5M41.5 15.5h5" />
      <circle cx="33" cy="19" r="0.9" fill="currentColor" />
      <circle cx="55" cy="19" r="0.9" fill="currentColor" />
      {/* Left tilted flute */}
      <path d="M27 25l8.8-3.8c2.8 7.5 3.6 15.2.8 21.5c-1.4 3.2-3.8 4.4-6.4 3.2c-2.6-1.2-3.6-4.2-3.4-8C27 32.5 27 28 27 25Z" />
      <path d="M28.5 32.5c2.2 1.2 5.2.6 7.4-.6" />
      <path d="M31.6 46.2L22 68.5" />
      <ellipse cx="22" cy="69" rx="7.5" ry="2.2" transform="rotate(-12 22 69)" />
      {/* Right tilted flute */}
      <path d="M61 25l-8.8-3.8c-2.8 7.5-3.6 15.2-.8 21.5c1.4 3.2 3.8 4.4 6.4 3.2c2.6-1.2 3.6-4.2 3.4-8c-.2-5.4-.2-9.9-.2-12.9Z" />
      <path d="M59.5 32.5c-2.2 1.2-5.2.6-7.4-.6" />
      <path d="M56.4 46.2L66 68.5" />
      <ellipse cx="66" cy="69" rx="7.5" ry="2.2" transform="rotate(12 66 69)" />
      {/* Silk bow connecting stems */}
      <path d="M44 53c-4.5-3.8-8.5-2.2-7.8 1.4c.6 3 4.8 2.4 7.8-1.4Z" />
      <path d="M44 53c4.5-3.8 8.5-2.2 7.8 1.4c-.6 3-4.8 2.4-7.8-1.4Z" />
      <path d="M43.2 54.2l-3.8 11.5" />
      <path d="M44.8 54.2l3.8 11.5" />
    </svg>
  );
}

export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.35} aria-hidden>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function MusicNote({
  className = "",
  muted = false,
}: {
  className?: string;
  muted?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
      {muted && <line x1="3" y1="3" x2="21" y2="21" />}
    </svg>
  );
}

export type DetailKey =
  | "rituals"
  | "attire"
  | "evenings"
  | "parking"
  | "hospitality";

export function DetailIllustration({
  kind,
  className = "",
}: {
  kind: DetailKey;
  className?: string;
}) {
  switch (kind) {
    case "rituals":
      return <RitualPavilionIcon className={className} />;
    case "attire":
      return <RibbonHeelsIcon className={className} />;
    case "evenings":
      return <DancingCoupleIcon className={className} />;
    case "parking":
      return <VintageCarIcon className={className} />;
    case "hospitality":
      return <ToastingGlassesIcon className={className} />;
  }
}
