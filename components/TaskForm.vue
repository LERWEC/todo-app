<template>
  <div class="flex justify-center w-full">
    <UCard class="w-full max-w-2xl shadow-sm border border-gray-200 dark:border-gray-700">
      <template #header>
        <div class="text-center">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-2">
            <UIcon name="i-heroicons-plus-circle" class="w-6 h-6 text-primary-500" />
            Новая задача
          </h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Заполните детали, чтобы создать задачу
          </p>
        </div>
      </template>

      <div class="space-y-5">
        <UFormField label="Заголовок" required>
          <UInput
            v-model="title"
            placeholder="Например: Подготовить отчет"
            icon="i-heroicons-document-text"
            class="w-full"
            size="lg"
          />
        </UFormField>

        <UFormField label="Описание" required>
          <UTextarea
            v-model="description"
            placeholder="Подробности задачи..."
            size="lg"
            class="w-full"
            autoresize
          />
        </UFormField>

        <UFormField label="Дедлайн" required>
          <UInput
            v-model="dueDate"
            type="date"
            icon="i-heroicons-calendar"
            size="lg"
          />
        </UFormField>

        <div class="pt-2">
          <UButton
            @click="addTask"
            :loading="loading"
            size="lg"
            label="Создать задачу"
            icon="i-heroicons-check"
            trailing
          />
        </div>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '~/composables/useAuth'

const toast = useToast()

const title = ref('')
const description = ref('')
const dueDate = ref('')
const loading = ref(false)

const emit = defineEmits<{
  (e: 'task-added'): void
}>()

const { fetchWithAuth } = useAuth()

const addTask = async () => {
  if (!title.value.trim() || !description.value.trim() || !dueDate.value.trim()) {
    toast.add({
      title: 'Ошибка',
      description: 'Все поля обязательны для заполнения',
      color: 'error',
      icon: 'i-heroicons-exclamation-circle'
    })
    return
  }

  // Валидация формата даты (YYYY-MM-DD)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/
  if (!dateRegex.test(dueDate.value.trim())) {
    toast.add({
      title: 'Неверный формат',
      description: 'Дата должна быть в формате YYYY-MM-DD',
      color: 'warning',
      icon: 'i-heroicons-clock'
    })
    return
  }

  try {
    loading.value = true

    await fetchWithAuth('/api/tasks', {
      method: 'POST',
      body: {
        title: title.value.trim(),
        description: description.value.trim(),
        dueDate: dueDate.value.trim()
      }
    })

    toast.add({
      title: 'Успех',
      description: 'Задача успешно создана',
      color: 'success',
      icon: 'i-heroicons-check-circle'
    })

    title.value = ''
    description.value = ''
    dueDate.value = ''

    emit('task-added')

  } catch (e) {
    console.error('Ошибка при создании задачи', e)
    toast.add({
      title: 'Ошибка сервера',
      description: 'Не удалось создать задачу. Попробуйте позже.',
      color: 'error',
      icon: 'i-heroicons-x-circle'
    })
  } finally {
    loading.value = false
  }
}
</script>