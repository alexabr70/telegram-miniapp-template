import { useMemo } from 'react';

export interface ThemeColors {
  bgColor: string;
  textColor: string;
  hintColor: string;
  linkColor: string;
  buttonColor: string;
  buttonTextColor: string;
  secondaryBgColor: string;
  headerBgColor: string;
  accentTextColor: string;
  sectionBgColor: string;
  sectionHeaderTextColor: string;
  subtitleTextColor: string;
  destructiveTextColor: string;
}

const DEFAULT_LIGHT_THEME: ThemeColors = {
  bgColor: '#ffffff',
  textColor: '#000000',
  hintColor: '#999999',
  linkColor: '#2481cc',
  buttonColor: '#5288c1',
  buttonTextColor: '#ffffff',
  secondaryBgColor: '#efeff3',
  headerBgColor: '#ffffff',
  accentTextColor: '#2481cc',
  sectionBgColor: '#ffffff',
  sectionHeaderTextColor: '#6d6d71',
  subtitleTextColor: '#999999',
  destructiveTextColor: '#ff3b30',
};

const DEFAULT_DARK_THEME: ThemeColors = {
  bgColor: '#17212b',
  textColor: '#f5f5f5',
  hintColor: '#708499',
  linkColor: '#6ab3f3',
  buttonColor: '#5288c1',
  buttonTextColor: '#ffffff',
  secondaryBgColor: '#232e3c',
  headerBgColor: '#17212b',
  accentTextColor: '#6ab2f2',
  sectionBgColor: '#17212b',
  sectionHeaderTextColor: '#6ab2f2',
  subtitleTextColor: '#708499',
  destructiveTextColor: '#ec3942',
};

export function useTheme() {
  const themeParams = window.Telegram?.WebApp?.themeParams;

  const colors: ThemeColors = useMemo(() => {
    if (!themeParams) {
      // Detect system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? DEFAULT_DARK_THEME : DEFAULT_LIGHT_THEME;
    }

    return {
      bgColor: themeParams.bg_color || DEFAULT_LIGHT_THEME.bgColor,
      textColor: themeParams.text_color || DEFAULT_LIGHT_THEME.textColor,
      hintColor: themeParams.hint_color || DEFAULT_LIGHT_THEME.hintColor,
      linkColor: themeParams.link_color || DEFAULT_LIGHT_THEME.linkColor,
      buttonColor: themeParams.button_color || DEFAULT_LIGHT_THEME.buttonColor,
      buttonTextColor: themeParams.button_text_color || DEFAULT_LIGHT_THEME.buttonTextColor,
      secondaryBgColor: themeParams.secondary_bg_color || DEFAULT_LIGHT_THEME.secondaryBgColor,
      headerBgColor: themeParams.header_bg_color || DEFAULT_LIGHT_THEME.headerBgColor,
      accentTextColor: themeParams.accent_text_color || DEFAULT_LIGHT_THEME.accentTextColor,
      sectionBgColor: themeParams.section_bg_color || DEFAULT_LIGHT_THEME.sectionBgColor,
      sectionHeaderTextColor: themeParams.section_header_text_color || DEFAULT_LIGHT_THEME.sectionHeaderTextColor,
      subtitleTextColor: themeParams.subtitle_text_color || DEFAULT_LIGHT_THEME.subtitleTextColor,
      destructiveTextColor: themeParams.destructive_text_color || DEFAULT_LIGHT_THEME.destructiveTextColor,
    };
  }, [themeParams]);

  const isDark = useMemo(() => {
    // Simple heuristic: if background is dark, we're in dark mode
    const bgColor = colors.bgColor;
    if (bgColor.startsWith('#')) {
      const hex = bgColor.slice(1);
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return luminance < 0.5;
    }
    return false;
  }, [colors.bgColor]);

  return {
    colors,
    isDark,
    isLight: !isDark,
  };
}
