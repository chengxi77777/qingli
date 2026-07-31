import axios from 'axios'

const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

request.interceptors.response.use(
  (res) => {
    const body = res.data
    if (body.code === 200) return body.data
    if (body.code === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('userId')
      window.location.hash = '#/login'
    }
    return Promise.reject(new Error(body.message || '请求失败'))
  },
  (err) => Promise.reject(err),
)

export default request
