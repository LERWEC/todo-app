import { readBody, createError, setCookie } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  if (email === 'user@test.com' && password === '123456') {
    setCookie(event, 'auth_token', 'fake-jwt-token', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/'
    })
    
    return { token: 'fake-jwt-token', email, role: 'user' }
  }

  throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
})