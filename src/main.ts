import { createApp } from 'vue'
import { createPinia } from 'pinia' // 1. استيراد
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia()) // 2. تفعيل
app.use(router)
app.mount('#app')