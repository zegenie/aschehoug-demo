import '@/assets/base.scss'
import '@/assets/main.scss'
import 'primeicons/primeicons.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createAuth0 } from '@auth0/auth0-vue'
import { createI18n } from 'vue-i18n'

import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

import localeNo from '@/locale/no.json'
import App from '@/App.vue'
import router from '@/router'

const i18n = createI18n({
    locale: 'no',
    messages: {
        'no': localeNo
    }
})
const app = createApp(App)

app.use(createAuth0({
    domain: import.meta.env.VITE_AUTH0_DOMAIN,
    clientId: import.meta.env.VITE_AUTH0_CLIENT_ID,
    authorizationParams: {
        redirect_uri: window.location.origin
    }
}))

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
})

app.mount('#app')
