import { getCookie } from 'h3'

export default defineNuxtRouteMiddleware((to, from) => {
  const event = useRequestEvent()
  
  let token: string | null = null
  
  if (import.meta.server && event) {
    token = getCookie(event, 'auth_token') ?? null
  } else if (import.meta.client) {
    token = 'client-check' 
  }

  if (!token && to.path !== '/login') {
    return navigateTo('/login', { replace: true })
  }
  
  if (token && to.path === '/login') {
    return navigateTo('/', { replace: true })
  }
})