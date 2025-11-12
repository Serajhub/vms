import axios from 'axios'


const api = axios.create({
baseURL: '/api', // replace with your real backend base URL
timeout: 10000
})


// Request interceptor: attach token if exists
api.interceptors.request.use((config) => {
const token = localStorage.getItem('ifmis_token')
if (token) config.headers['Authorization'] = `Bearer ${token}`
return config
}, (error) => Promise.reject(error))


// Response interceptor: handle 401 globally
api.interceptors.response.use((res) => res, (error) => {
if (error.response && error.response.status === 401) {
// simple handling — in app use AuthContext or event bus to logout
localStorage.removeItem('ifmis_token')
localStorage.removeItem('ifmis_vendorId')
// optional: redirect to login
window.location.href = '/'
}
return Promise.reject(error)
})


export default api