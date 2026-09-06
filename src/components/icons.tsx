type IconProps = {
  className?: string;
};

/*
  Brand glyphs are filled silhouettes so they sit at the same optical weight;
  authored marks (Stellar Echoes, Coffee) follow suit.

  Color: monochrome (`currentColor`) at rest, matching the rail's muted->white
  hover language. Icons with a real, recognizable brand color (LinkedIn,
  Discord, Instagram, Gmail) crossfade to it on `group-hover`/
  `group-focus-visible` -- rendered as two stacked copies of the same paths,
  one in currentColor, one in the brand color/gradient, cross-faded via
  opacity. This only requires the parent link to carry `group`, which the
  social rail in Experience.tsx already does.

  GitHub is left monochrome always: its mark has no real brand hue beyond
  black/white, so inventing one would be less authentic, not more.
*/

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/* Shared between both crossfade layers so the two paint passes stay pixel-identical. */
function InstagramGlyph() {
  return (
    <>
      <path d="M12 2c-2.72 0-3.06.01-4.12.06-1.07.05-1.8.22-2.43.47-.66.25-1.22.6-1.77 1.15-.55.55-.9 1.11-1.15 1.77-.25.63-.42 1.36-.47 2.43C2.01 8.94 2 9.28 2 12s.01 3.06.06 4.12c.05 1.07.22 1.8.47 2.43.25.66.6 1.22 1.15 1.77.55.55 1.11.9 1.77 1.15.63.25 1.36.42 2.43.47C8.94 21.99 9.28 22 12 22s3.06-.01 4.12-.06c1.07-.05 1.8-.22 2.43-.47.66-.25 1.22-.6 1.77-1.15.55-.55.9-1.11 1.15-1.77.25-.63.42-1.36.47-2.43.05-1.06.06-1.4.06-4.12s-.01-3.06-.06-4.12c-.05-1.07-.22-1.8-.47-2.43-.25-.66-.6-1.22-1.15-1.77-.55-.55-1.11-.9-1.77-1.15-.63-.25-1.36-.42-2.43-.47C15.06 2.01 14.72 2 12 2zm0 1.8c2.67 0 2.99.01 4.04.06.97.04 1.5.21 1.86.35.47.18.8.4 1.15.75.35.35.57.68.75 1.15.14.36.31.89.35 1.86.05 1.05.06 1.37.06 4.04s-.01 2.99-.06 4.04c-.04.97-.21 1.5-.35 1.86-.18.47-.4.8-.75 1.15-.35.35-.68.57-1.15.75-.36.14-.89.31-1.86.35-1.05.05-1.37.06-4.04.06s-2.99-.01-4.04-.06c-.97-.04-1.5-.21-1.86-.35-.47-.18-.8-.4-1.15-.75-.35-.35-.57-.68-.75-1.15-.14-.36-.31-.89-.35-1.86-.05-1.05-.06-1.37-.06-4.04s.01-2.99.06-4.04c.04-.97.21-1.5.35-1.86.18-.47.4-.8.75-1.15.35-.35.68-.57 1.15-.75.36-.14.89-.31 1.86-.35 1.05-.05 1.37-.06 4.04-.06z" />
      <path d="M12 15.33a3.33 3.33 0 1 1 0-6.66 3.33 3.33 0 0 1 0 6.66zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
      <circle cx="17.25" cy="6.75" r="1.2" />
    </>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <defs>
        <linearGradient id="instagram-brand" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFDC80" />
          <stop offset="25%" stopColor="#FCAF45" />
          <stop offset="55%" stopColor="#E1306C" />
          <stop offset="80%" stopColor="#C13584" />
          <stop offset="100%" stopColor="#5851DB" />
        </linearGradient>
      </defs>
      <g
        fill="currentColor"
        className="opacity-100 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
      >
        <InstagramGlyph />
      </g>
      <g
        fill="url(#instagram-brand)"
        className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <InstagramGlyph />
      </g>
    </svg>
  );
}

export function GmailIcon({ className }: IconProps) {
  const path =
    "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z";
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      {/* The four bands the real 2020 mark is built from, not a flat red approximation. */}
      <defs>
        <linearGradient id="gmail-brand" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EA4335" />
          <stop offset="38%" stopColor="#FBBC05" />
          <stop offset="65%" stopColor="#34A853" />
          <stop offset="100%" stopColor="#4285F4" />
        </linearGradient>
      </defs>
      <path
        d={path}
        fill="currentColor"
        className="opacity-100 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
      />
      <path
        d={path}
        fill="url(#gmail-brand)"
        className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
    </svg>
  );
}

export function DiscordIcon({ className }: IconProps) {
  const path =
    "M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z";
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d={path}
        fill="currentColor"
        className="opacity-100 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
      />
      {/* Official Blurple */}
      <path
        d={path}
        fill="#5865F2"
        className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
    </svg>
  );
}

/* Authored mark: a four-point star. Stands for the project, not a brand. */
export function StellarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 1.5c.28 3.4 1.05 5.86 2.35 7.15C15.64 9.95 18.1 10.72 21.5 11c-3.4.28-5.86 1.05-7.15 2.35-1.3 1.29-2.07 3.75-2.35 7.15-.28-3.4-1.05-5.86-2.35-7.15C8.36 12.05 5.9 11.28 2.5 11c3.4-.28 5.86-1.05 7.15-2.35C10.95 7.36 11.72 4.9 12 1.5z" />
    </svg>
  );
}

/* Authored mark: a cup, drawn rather than borrowed from the brand lockup. */
export function CoffeeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
      <path d="M17 10h1.5a2.75 2.75 0 0 1 0 5.5H17" />
      <path d="M8 2.5v2M12 2.5v2" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  const path =
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d={path}
        fill="currentColor"
        className="opacity-100 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
      />
      {/* Official LinkedIn Blue */}
      <path
        d={path}
        fill="#0A66C2"
        className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
    </svg>
  );
}

/*
  Authored mark for the identity badge — a small geometric monogram (an
  angular S, built from three bars), distinct from StellarIcon's star so the
  two marks don't compete for the same meaning. Stroke-based like CoffeeIcon,
  same weight, so the two authored marks read as one family.
*/
export function SumanMark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M12 3.5H4v4.5h8V13H4" />
    </svg>
  );
}

/*
  Speaker glyph — one shared body (filled, matching the brand icons' solid
  silhouette style), with the sound-wave accessory swapped for an X when
  muted. Same "slot" for either accessory so toggling never shifts the
  icon's visual centre of mass.
*/
export function SpeakerIcon({
  className,
  muted,
}: IconProps & { muted?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d="M4 9h5l7-6v18l-7-6h-5z" fill="currentColor" />
      {muted ? (
        <path
          d="M19 9l4 6M23 9l-4 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path
            d="M19 8.5a5 5 0 0 1 0 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M21 6a8.5 8.5 0 0 1 0 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

/* Transport glyph. */
export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M8 5.5v13a.5.5 0 0 0 .76.43l11-6.5a.5.5 0 0 0 0-.86l-11-6.5A.5.5 0 0 0 8 5.5z" />
    </svg>
  );
}
