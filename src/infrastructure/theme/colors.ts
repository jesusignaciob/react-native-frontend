export const colors = {
  primary: {
    main: '#007AFF',
    light: '#5AC8FA',
    dark: '#0051D5',
  },
  secondary: {
    main: '#5856D6',
    light: '#AF52DE',
    dark: '#3634A3',
  },
  success: {
    main: '#34C759',
    light: '#5AD427',
    dark: '#248A3D',
  },
  error: {
    main: '#FF3B30',
    light: '#FF6961',
    dark: '#D70015',
  },
  warning: {
    main: '#FF9500',
    light: '#FFB340',
    dark: '#C93400',
  },
  info: {
    main: '#5AC8FA',
    light: '#7DD3FC',
    dark: '#0EA5E9',
  },
  background: {
    default: '#FFFFFF',
    paper: '#F2F2F7',
    dark: '#000000',
  },
  text: {
    primary: '#000000',
    secondary: '#8E8E93',
    disabled: '#C7C7CC',
    inverse: '#FFFFFF',
  },
  border: {
    light: '#E5E5EA',
    main: '#C7C7CC',
    dark: '#8E8E93',
  },
  divider: '#E5E5EA',
} as const;

export type Colors = typeof colors;

