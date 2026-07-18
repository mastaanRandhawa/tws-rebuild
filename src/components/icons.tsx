import type { SVGProps } from "react";

/**
 * Icon set.
 *
 * Drawn to match the rest of the system rather than pulled from a library:
 * 1.5px strokes, square caps and joins (the design has no rounded corners
 * anywhere), no fills, and `currentColor` throughout so icons inherit the
 * hue of whatever they sit in.
 *
 * All are decorative by default — `aria-hidden` — because every one of them
 * accompanies a text label or sits inside a button that carries its own
 * accessible name. Pass `aria-hidden={false}` and a `<title>` if one ever
 * needs to stand alone.
 */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Icon({ size = 20, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Icon>
);

/** Outbound links and "jump away" affordances. */
export const ArrowUpRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Icon>
);

export const Menu = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Icon>
);

export const Close = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Icon>
);

export const Plus = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const ChevronDown = (p: IconProps) => (
  <Icon {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

export const Mail = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 5h18v14H3zM3 6l9 7 9-7" />
  </Icon>
);

export const Phone = (p: IconProps) => (
  <Icon {...p}>
    <path d="M8 3H4v4c0 7.18 5.82 13 13 13h4v-4l-4-2-2 2a15 15 0 0 1-7-7l2-2z" />
  </Icon>
);

export const Pin = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
    <path d="M9.5 9.5h5v5h-5z" />
  </Icon>
);

/** Marks a video media slot. */
export const Play = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 4h18v16H3zM10 9l5 3-5 3z" />
  </Icon>
);

/** Marks an image media slot. */
export const ImageIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 4h18v16H3z" />
    <path d="m3 16 5-5 4 4 3-3 6 6" />
    <path d="M15.5 8.5h.01" />
  </Icon>
);

/**
 * Burger that crossfades into a close mark.
 *
 * The two glyphs are stacked and swapped with opacity plus a quarter turn,
 * rather than translating individual bars into an X. Same read, and it keeps
 * the site's rule that nothing slides vertically — including inside a control.
 */
export function MenuToggleIcon({ open, size = 22 }: { open: boolean; size?: number }) {
  return (
    <span
      className="relative inline-block"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <Menu
        size={size}
        className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
        }`}
      />
      <Close
        size={size}
        className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
        }`}
      />
    </span>
  );
}
