import { DEFAULT_THEME_CONFIG, type ThemeBrandingConfig } from 'synolic.core/theme'

export const RUDINS_APP_ID = 'rudinsreach'
export const RUDINS_THEME_STORAGE_KEY = 'synolic_theme_config_rudinsreach_v1'
export const RUDINS_ACCENT = '#FF642D'

/** Same branding as the workspace-theme-rudinsreach record in CloudBaud. */
export const RUDINS_DEFAULT_THEME: Partial<ThemeBrandingConfig> = {
  brand: {
    ...DEFAULT_THEME_CONFIG.brand,
    name: 'Rudins Reach',
    shortCode: 'RR',
    tagline: 'Online Marketing Platform',
    footerBrand: '© 2026 Rudins Reach',
    logoDarkUrl: '/RudinsReach_Logo.png',
    logoLightUrl: '/RudinsReach_Logo.png',
    faviconUrl: '/RudinsReach_Logo.png',
    logoColorMode: 'original',
    logoSizePx: 40,
  },
  mode: 'light',
  accent: RUDINS_ACCENT,
  // Keep good, warning and error colours separate from the orange accent.
  statusColors: {
    syncOkWithAccent: false,
    syncInfoWithAccent: false,
    ok: '#008B4B',
    warn: '#B45309',
    error: '#D93025',
    info: '#006DFF',
  },
}
