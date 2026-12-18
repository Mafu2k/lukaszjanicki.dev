import { createSSRApp } from 'vue'
import './style.css'
import App from './App.vue'

// createSSRApp, bo index.html przychodzi już z prerenderowaną treścią
// (scripts/prerender.mjs) i Vue tylko ją "ożywia" zamiast renderować od zera.
createSSRApp(App).mount('#app')
