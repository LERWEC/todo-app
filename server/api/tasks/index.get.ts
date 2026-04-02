import { tasks } from '../../db'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const sortBy = query.sortBy as 'date' | 'status' | undefined

  let result = [...tasks]

  if(sortBy === 'date') {
    result.sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
  } else if(sortBy === 'status') {
    result.sort((a,b) => Number(a.isCompleted) - Number(b.isCompleted))
  }

  return result
})