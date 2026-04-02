import { readBody } from 'h3'
import type { Task } from "~/types/task"
import { tasks, getNextId } from '../../db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const newTask: Task = {
    id: getNextId(),
    title: body.title,
    description: body.description,
    dueDate: body.dueDate,
    isCompleted: body.isCompleted || false,
    owner: body.owner || 'user@test.com'
  }
  tasks.push(newTask)
  return newTask
})