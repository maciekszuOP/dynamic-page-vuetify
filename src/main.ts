/*
  Wejście całego projektu. Vuetify 3 + Pinia.
*/
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Ikony
import '@mdi/font/css/materialdesignicons.css'

// helper: odczyt systemowego trybu
function getPrefersDark(): boolean {
  try {
    return typeof window !== 'undefined'
      && !!window.matchMedia
      && window.matchMedia('(prefers-color-scheme: dark)').matches
  } catch {
    return false
  }
}

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    // startowy motyw na podstawie systemu
    defaultTheme: getPrefersDark() ? 'dark' : 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          background: '#f6f7f9',
          surface: '#ffffff',
          primary: '#1976d2',
          secondary: '#424242',
          error: '#b00020',
          info: '#2196f3',
          success: '#4caf50',
          warning: '#fb8c00',
        },
      },
      dark: {
        dark: true,
        colors: {
          background: '#121212',
          surface: '#1e1e1e',
          primary: '#90caf9',
          secondary: '#b0bec5',
          error: '#f44336',
          info: '#2196f3',
          success: '#4caf50',
          warning: '#fb8c00',
        },
      },
    },
  },
})

// 🔁 reaguj na zmianę motywu systemowego (bez framework)
if (typeof window !== 'undefined' && window.matchMedia) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
const apply = (isDark: boolean) => {
  vuetify.theme.change(isDark ? 'dark' : 'light')
}
  // ustaw od razu
  apply(mq.matches)
  // nasłuchuj zmian
  if (mq.addEventListener) {
    mq.addEventListener('change', (e) => apply(e.matches))
  } else if ((mq as any).addListener) {
    ;(mq as any).addListener((e: MediaQueryListEvent) => apply(e.matches))
  }
}

const app = createApp(App)
app.use(createPinia())
app.use(vuetify)
app.mount('#app')
