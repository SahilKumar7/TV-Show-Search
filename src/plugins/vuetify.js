import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

const crimsonCurtainDark = {
  dark: true,
  colors: {
    background: '#1A0A0A',
    surface: '#2D1515',
    'surface-bright': '#3D2020',
    'surface-variant': '#4A2828',
    primary: '#DC2626',
    secondary: '#D4A843',
    accent: '#FBBF24',
    error: '#EF4444',
    warning: '#FBBF24',
    info: '#60A5FA',
    success: '#34D399',
    'on-background': '#F0E6E6',
    'on-surface': '#F0E6E6',
  },
}

const crimsonCurtainLight = {
  dark: false,
  colors: {
    background: '#FFF7ED',
    surface: '#FFFFFF',
    'surface-bright': '#FFFFFF',
    'surface-variant': '#FDE8D8',
    primary: '#B91C1C',
    secondary: '#B8860B',
    accent: '#D97706',
    error: '#DC2626',
    warning: '#D97706',
    info: '#3B82F6',
    success: '#10B981',
    'on-background': '#2D1515',
    'on-surface': '#2D1515',
  },
}

export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: crimsonCurtainDark,
      light: crimsonCurtainLight,
    },
  },
  defaults: {
    VCard: { rounded: 'lg', elevation: 4 },
    VBtn: { rounded: 'lg' },
    VChip: { rounded: 'lg' },
    VTextField: { variant: 'outlined', rounded: 'lg' },
  },
})
