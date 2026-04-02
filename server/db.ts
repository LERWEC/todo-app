import type { Task } from "~/types/task"

let taskId = 1
export const tasks: Task[] = []

export function getNextId() {
  return taskId++
}