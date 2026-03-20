import { createApp } from 'vue'
import '@/styles/index.scss'
import App from './page/index.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
createApp(App).use(ElementPlus).mount('#app')
