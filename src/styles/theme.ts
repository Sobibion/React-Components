// 默认主题配置
export const defaultTheme = {
  colors: {
    primary: '#1890ff',
    secondary: '#6c757d',
    success: '#52c41a',
    warning: '#faad14',
    error: '#f5222d',
    info: '#13c2c2',
    white: '#ffffff',
    black: '#000000',
    gray: {
      1: '#f7f8fa',
      2: '#f2f3f5',
      3: '#e9ecef',
      4: '#dee2e6',
      5: '#ced4da',
      6: '#adb5bd',
      7: '#6c757d',
      8: '#495057',
      9: '#343a40',
      10: '#212529',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    base: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
  },
  borderRadius: {
    sm: 4,
    base: 6,
    lg: 8,
  },
  breakpoints: {
    xs: 480,
    sm: 768,
    md: 992,
    lg: 1200,
    xl: 1600,
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    base: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
  },
  transition: {
    base: 'all 0.2s ease-in-out',
    fast: 'all 0.15s ease-in-out',
    slow: 'all 0.3s ease-in-out',
  },
};

// 暗黑主题配置
export const darkTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    primary: '#3b82f6',
    secondary: '#8b5cf6',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#06b6d4',
    white: '#0f172a',
    black: '#f8fafc',
    gray: {
      1: '#334155',
      2: '#1e293b',
      3: '#475569',
      4: '#64748b',
      5: '#94a3b8',
      6: '#cbd5e1',
      7: '#e2e8f0',
      8: '#f1f5f9',
      9: '#f8fafc',
      10: '#ffffff',
    },
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.3)',
    base: '0 1px 3px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.2)',
    lg: '0 10px 15px rgba(0, 0, 0, 0.4), 0 4px 6px rgba(0, 0, 0, 0.2)',
  },
};

// 主题类型定义
export type Theme = typeof defaultTheme;
export type ThemeColors = Theme['colors'];
export type ThemeSpacing = Theme['spacing'];
export type ThemeFontSize = Theme['fontSize'];
export type ThemeBorderRadius = Theme['borderRadius'];
export type ThemeBreakpoints = Theme['breakpoints'];
export type ThemeShadows = Theme['shadows'];
export type ThemeTransition = Theme['transition'];

// 主题配置映射
export const themes = {
  default: defaultTheme,
  dark: darkTheme,
};

// 主题名称类型
export type ThemeName = keyof typeof themes;

// 默认导出
export default defaultTheme; 