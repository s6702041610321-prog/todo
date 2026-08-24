// theme.ts
// Central place for colors, spacing and typography so every screen/component
// looks consistent. Import from here instead of hard-coding hex values.
//
// Dark, moody palette: near-black charcoal base + electric violet accent.

export const colors = {
  background: '#0B0D14',     // near-black, slightly blue charcoal
  surface: '#161923',        // card surface, one step lighter than bg
  surfaceRaised: '#1E2230',  // modal / raised surface
  primary: '#8B5CF6',        // electric violet accent (header, active states)
  primaryDark: '#6D3FE0',
  primaryGlow: 'rgba(139, 92, 246, 0.18)', // soft glow behind active chips
  success: '#22D3B0',        // cool teal for "done"
  danger: '#F5566B',         // muted red for delete
  warning: '#F5B841',
  textPrimary: '#EDEEF5',
  textSecondary: '#7B8095',
  textOnPrimary: '#FFFFFF',
  border: '#252A3A',
  todoBg: '#8B5CF6',
  doneBg: '#2A2E3D',
  chipBg: '#1C202C',
  chipActiveBg: '#8B5CF6',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
};

export const typography = {
  title: { fontSize: 20, fontWeight: '700' as const },
  body: { fontSize: 16, fontWeight: '500' as const },
  caption: { fontSize: 12, fontWeight: '500' as const },
};

// On a dark background a soft light-colored shadow barely reads, so cards
// rely mainly on a subtle border for definition, with a faint black shadow
// underneath for a bit of depth on iOS.
export const shadow = {
  borderWidth: 1,
  borderColor: '#252A3A',
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.35,
  shadowRadius: 12,
  elevation: 3,
};

// Optional accent glow, useful behind the primary "+" button or active chip.
export const glow = {
  shadowColor: '#8B5CF6',
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.5,
  shadowRadius: 10,
  elevation: 6,
};
