import { tasks } from '../../db'

export default defineEventHandler((event) => {
  const id = parseInt(event.context.params?.id || '')
  const index = tasks.findIndex(t => t.id === id)
  if(index === -1) throw createError({ statusCode: 404, statusMessage: 'Task not found' })
  const deleted = tasks.splice(index, 1)
  return deleted[0]
})