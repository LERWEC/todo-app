<template>
  <div 
  class="group relative rounded-xl border p-4 transition-all duration-200 bg-white dark:bg-gray-800"
    :class="
      task.isCompleted 
        ? 'border-gray-200 dark:border-gray-700 opacity-75' 
        : 'border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-400 hover:shadow-md'
    "
  >
    <div class="flex items-start gap-3">
      <div class="pt-1">
        <UCheckbox 
          v-model="localTask.isCompleted" 
          :ui="{base: 'cursor-pointer'}"
          @change="updateTask"
        />
      </div>

      <div class="flex-1 min-w-0 space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
          <span 
            v-if="!editing" 
            class="font-medium text-gray-900 dark:text-white truncate"
            :class="task.isCompleted && 'line-through text-gray-400 dark:text-gray-500'"
          >
            {{ task.title }}
          </span>
          <UInput 
            v-else 
            v-model="localTask.title" 
            size="sm" 
            class="w-full sm:w-auto"
          />
          
          <UBadge 
            variant="subtle" 
            size="xs" 
            class="w-fit"
            :color="task.isCompleted ? 'neutral' : 'primary'"
          >
            <UIcon name="i-heroicons-calendar" class="w-3 h-3 mr-1" />
            {{ task.dueDate }}
          </UBadge>
        </div>

        <div>
          <p 
            v-if="!editing" 
            class="text-sm text-gray-600 dark:text-gray-300"
            :class="task.isCompleted && 'line-through text-gray-400 dark:text-gray-600'"
          >
            {{ task.description }}
          </p>
          <UTextarea 
            v-else 
            v-model="localTask.description" 
            size="sm" 
            :rows="2"
            class="w-full"
          />
        </div>
      </div>

      <div class="flex flex-col sm:items-end gap-2">
        <div class="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <UButton 
            v-if="!editing" 
            variant="ghost" 
            color="neutral" 
            size="xs" 
            icon="i-heroicons-pencil-square" 
            @click="editing = true"
            title="Редактировать"
          />
          <UButton 
            v-else 
            variant="solid" 
            color="success" 
            size="xs" 
            icon="i-heroicons-check" 
            @click="updateTask"
            title="Сохранить"
          />
          <UButton 
            variant="ghost" 
            color="error" 
            size="xs" 
            icon="i-heroicons-trash" 
            @click="deleteTask"
            title="Удалить"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ task: any }>()
const emit = defineEmits(['updated', 'deleted'])

const { fetchWithAuth } = useAuth()

const editing = ref(false)
const localTask = ref({ ...props.task })

watch(() => props.task, (v) => (localTask.value = { ...v }))

const updateTask = async () => {
  await fetchWithAuth(`/api/tasks/${localTask.value.id}`, { method: 'PUT', body: localTask.value })
  editing.value = false
  emit('updated')
}

const deleteTask = async () => {
  await fetchWithAuth(`/api/tasks/${localTask.value.id}`, { method: 'DELETE' })
  emit('deleted')
}
</script>