import { readBody } from 'h3'
import { tasks } from '../../db'

export default defineEventHandler(async (event) => {
  const id = parseInt(event.context.params?.id || 'event.context.params?.id')
  const body = await readBody(event)
  const task = tasks.find(t => t.id === id)
  if(!task) throw createError({ statusCode: 404, statusMessage: 'Task not found' })
  Object.assign(task, body)
  return task
})