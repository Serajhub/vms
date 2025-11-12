import api from './api'


export async function loginService({ identifier, password }) {
// Replace with real endpoint, here's a mock example
if (identifier === 'vendor@example.com' && password === 'Password123') {
// mock response
return { token: 'mock-token', vendorId: 'VND-001' }
}
// Real request example:
// const res = await api.post('/auth/login', { identifier, password })
// return res.data
const res = await new Promise((_, reject) => setTimeout(() => reject(new Error('Invalid credentials')), 600))
return res
}


export async function registerService({ name, email, password }) {
// Example: return api.post('/auth/register',{name,email,password})
return { ok: true }
}


export async function forgotPasswordService({ identifier }) {
// Example: return api.post('/auth/forgot',{identifier})
return { ok: true }
}