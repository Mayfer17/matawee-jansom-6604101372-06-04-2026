import { defineBoot } from '#q-app/wrappers'
import axios from 'axios'

// 🌍 baseURL มาจาก .env (dev) หรือ fallback เป็น /api (prod)
const apiBase = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: apiBase
})

export default defineBoot(({ app }) => {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
})

export { api }
