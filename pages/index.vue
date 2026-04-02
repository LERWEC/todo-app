<template>
  <div class="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
      <div class="flex gap-4">
        <UButton 
          variant="ghost" 
          color="error" 
          size="sm" 
          icon="i-heroicons-arrow-left-on-rectangle" 
          label="Выйти" 
          @click="handleLogout"
        />
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
          Задачи
        </h1>
      </div>
      
      <USelect
        v-model="sortBy"
        :items="[
          { label: 'По дате', value: 'date' },
          { label: 'По статусу', value: 'status' }
        ]"
        icon="i-heroicons-funnel"
        class="w-full sm:w-48 cursor-pointer"
      />
    </div>

    <div class="mb-8">
      <TaskForm @task-added="loadTasks" />
    </div>
    
    <div v-if="loading" class="space-y-3">
      <USkeleton v-for="n in 3" :key="n" class="h-16 w-full rounded-lg" />
    </div>

    <div v-else-if="tasks.length === 0" class="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <UIcon name="i-heroicons-clipboard-document-list" class="w-12 h-12 text-gray-400 mb-3" />
      <p class="text-gray-500 dark:text-gray-400 text-lg">Нет задач</p>
    </div>
    
    <div v-else class="grid gap-4 grid-cols-1 md:grid-cols-2">
      <TaskItem 
        v-for="task in tasks" 
        :key="task.id" 
        :task="task" 
        @updated="loadTasks" 
        @deleted="loadTasks" 
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Task } from "~/types/task"

definePageMeta({
  middleware: 'auth',
})

const { fetchWithAuth, logout } = useAuth()
const tasks = ref<Task[]>([])
const loading = ref(false)
const sortBy = ref<'date'|'status'>('date')

const loadTasks = async (sort: 'date' | 'status' = 'date') => {
  loading.value = true
  tasks.value = await fetchWithAuth<Task[]>(`/api/tasks?sortBy=${sort}`)
  loading.value = false
}

const handleLogout = () => {
  logout()
}

watch(sortBy, (val) => {
  loadTasks(val)
})

onMounted(loadTasks)
</script>