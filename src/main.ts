import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import SmartDesign from '@fs/smart-design'
import '@fs/smart-design/dist/style.css'

const app = createApp(App)
app.use(SmartDesign)
app.mount('#app')   

