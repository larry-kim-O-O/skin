
import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { createHead } from '@vueuse/head'
import 'vuetify/styles'
import './styles/main.css'

import App from './App.vue'
import router, { routes } from './router'

const i18n = createI18n({
  legacy: false,
  locale: 'ja',
  messages: {
    ja: {
      app: { title: 'オンライン肌診断', tagline: 'バウマンとパーソナルカラーを簡単に' },
      nav: { home: 'ホーム' },
      cta: { start: 'はじめる', next: '次へ', prev: '戻る' },
      seo: { desc: '16/35問のバウマン肌タイプとパーソナルカラーを日本語で診断。保存・再開、低刺激のおすすめ商品も表示。' }
    }
  }
})

const vuetify = createVuetify({
  components, directives,
  icons: { defaultSet: 'mdi' },
  theme: {
    defaultTheme: 'pastel',
    themes: {
      pastel: { dark: false, colors: {
        primary: '#A78BFA', secondary: '#93C5FD', background: '#FAFAFF', surface: '#FFFFFF',
        info: '#A7F3D0', success: '#86EFAC', warning: '#FDE68A', error: '#FCA5A5'
      }}
    }
  }
})

export const createApp = ViteSSG(
  App,
  { routes, base: import.meta.env.BASE_URL },
  ({ app, router }) => {
    app.use(createPinia()).use(i18n).use(vuetify).use(createHead())

    // default title & meta
    const site = import.meta.env.VITE_SITE_URL || ''
    router.afterEach((to) => {
      const title = (to.meta?.title as string) || 'スキン診断'
      const desc = '16/35問のバウマン肌タイプとパーソナルカラーを日本語で診断。保存・再開、低刺激のおすすめ商品も表示。'
      const canonical = site ? (new URL(to.fullPath, site)).toString() : undefined
      if (typeof document !== 'undefined') {
        document.title = title
        const set = (sel: string, attr: string, val: string) => {
          let el = document.querySelector(sel) as HTMLLinkElement | HTMLMetaElement | null
          if (!el && typeof document !== 'undefined') {
            el = sel.startsWith('link') ? document.createElement('link') : document.createElement('meta')
            if (sel.includes('[rel="canonical"]')) (el as HTMLLinkElement).rel = 'canonical'
            if (sel.includes('[name="description"]')) (el as HTMLMetaElement).setAttribute('name','description')
            document.head.appendChild(el)
          }
          if (el) el.setAttribute(attr, val)
        }
        if (canonical) set('link[rel="canonical"]','href', canonical)
        set('meta[name="description"]','content', desc)
        set('meta[property="og:title"]','content', title)
        set('meta[property="og:description"]','content', desc)
        set('meta[property="og:type"]','content', 'website')
        if (canonical) set('meta[property="og:url"]','content', canonical)
        set('meta[name="twitter:card"]','content','summary_large_image')
      }
    })
  }
)
