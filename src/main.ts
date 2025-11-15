import { createApp } from 'vue'
import App from './App.vue'

import './assets/style.scss'

import router from '@/router'
import { createPinia } from 'pinia'
import { ElLoadingDirective } from 'element-plus'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.directive('loading', ElLoadingDirective)
app.use(router)

app.mount('#app')
