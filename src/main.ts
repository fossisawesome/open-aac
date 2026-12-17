import { mount } from 'svelte'
import { registerSW } from 'virtual:pwa-register'
import './app.css'
import App from './App.svelte'

const app = mount(App, {
  target: document.getElementById('app')!,
})

// Cache the app for offline use and pick up new versions automatically.
registerSW({
  immediate: true,
  onOfflineReady() {
    window.dispatchEvent(new Event('open-aac:offline-ready'))
  },
})

export default app
