import type { ExerciseLevel } from '../../features/exercises/model/exercise';

export const colors = {
  canvas: '#F5F1EA',
  surface: '#FFFDF8',
  surfaceMuted: '#ECE6DC',
  ink: '#1D1B18',
  text: '#46413B',
  textMuted: '#756E65',
  border: '#D9D0C4',
  action: '#D94B32',
  actionPressed: '#B83B27',
  actionSoft: '#F9DDD5',
  support: '#3D7A5B',
  supportSoft: '#DCEBDD',
  warning: '#A96318',
  warningSoft: '#FBEACB',
  danger: '#AF3E34',
  dangerSoft: '#F8DDD8',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const radii = {
  small: 4,
  medium: 8,
  round: 999,
} as const;

export const fonts = {
  displayBold: 'Fraunces_700Bold',
  displayBlack: 'Fraunces_900Black',
  body: 'Sora_400Regular',
  bodyBold: 'Sora_700Bold',
  bodyExtraBold: 'Sora_800ExtraBold',
} as const;

export const shadows = {
  card: {
    shadowColor: '#3A3128',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
} as const;

export const LEVEL_COLORS: Record<ExerciseLevel, { background: string; text: string }> = {
  Principiante: { background: colors.supportSoft, text: colors.support },
  Intermedio: { background: colors.warningSoft, text: colors.warning },
  Avanzado: { background: colors.dangerSoft, text: colors.danger },
};
