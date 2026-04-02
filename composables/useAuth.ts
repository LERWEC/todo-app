import { getCookie } from 'h3'

export const useAuth = () => {
  const token = ref<string>('')
  const router = useRouter()

  if (import.meta.server) {
    const event = useRequestEvent()
    if (event) {
      token.value = getCookie(event, 'auth_token') || ''
    }
  }

  const login = async (email: string, password: string) => {
    const res = await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email, password }
    })
    token.value = res.token
    return res
  }

  const logout = async () => {
    await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    token.value = ''
    router.push('/login')
  }

  const fetchWithAuth = async <T = any>(url: string, opts: any = {}): Promise<T> => {
    return await $fetch(url, opts) as T
  }

  return { token, login, logout, fetchWithAuth }
}