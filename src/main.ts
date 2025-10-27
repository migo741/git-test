import { createApp } from 'vue'
import App from './App.vue'
import SmartDesign from "@fs/smart-design-crm"
import '@fs/smart-design-crm/dist/style.css'
import 'ant-design-vue/dist/antd.css'
import Antd from 'ant-design-vue'

const app = createApp(App)
app.use(SmartDesign)
app.use(Antd);
app.mount('#app')
