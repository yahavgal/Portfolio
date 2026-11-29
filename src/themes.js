// Design tokens. The palette is Synapse's: warm graphite, Body red, Mind amber
// and Solar Gold. On this site the colors also carry meaning:
//   body (red)   -> code
//   mind (amber) -> design
//   gold         -> where the two meet
export const theme = {
  color: {
    bg: '#0B0C0A',
    surface: '#141613',
    surfaceRaised: '#1C1E1B',
    // The backdrop behind project artwork, and the bezel of a device frame.
    cover: '#0E0F0D',
    bezel: '#050605',
    line: '#272A25',
    lineStrong: '#3A3D37',
    // Borders of form fields need 3:1 against their surroundings to be findable.
    fieldLine: '#696D64',
    text: '#F7F1E5',
    textMuted: '#BFB7A9',
    textFaint: '#918A7E',
    body: '#EF4444',
    mind: '#FD9C00',
    gold: '#E9B85F',
    onAccent: '#0B0C0A',
  },
  // Same colors as "r, g, b" so components can set their own alpha.
  rgb: {
    bg: '11, 12, 10',
    surface: '20, 22, 19',
    text: '247, 241, 229',
    body: '239, 68, 68',
    mind: '253, 156, 0',
    gold: '233, 184, 95',
  },
  radius: {
    sm: '8px',
    md: '14px',
    lg: '22px',
    pill: '999px',
  },
  layout: {
    max: '1120px',
    gutter: 'clamp(20px, 5vw, 40px)',
    headerHeight: '72px',
  },
  ease: {
    out: 'cubic-bezier(0.22, 1, 0.36, 1)',
    inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  },
  z: {
    header: 100,
    overlay: 200,
    lightbox: 300,
  },
};

// The discipline a piece of work belongs to, mapped onto the palette.
export const disciplineColor = {
  code: theme.color.body,
  design: theme.color.mind,
  both: theme.color.gold,
};
