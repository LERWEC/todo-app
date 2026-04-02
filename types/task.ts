export interface Task {
  id: number
  title: string
  description: string
  dueDate: string
  isCompleted: boolean
  owner: string // email создателя
}