<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12">
    <UCard class="w-full max-w-md shadow-lg border border-gray-200 dark:border-gray-700">
      <template #header>
        <div class="text-center">
          <div class="mx-auto w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mb-3">
            <UIcon name="i-heroicons-lock-closed" class="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Вход в аккаунт</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Введите данные для продолжения</p>
        </div>
      </template>

      <form @submit.prevent="doLogin" class="space-y-5">
        <UFormField label="Email">
          <UInput
            v-model="email"
            type="email"
            placeholder="name@example.com"
            icon="i-heroicons-envelope"
            size="lg"
            autocomplete="email"
          />
        </UFormField>

        <UFormField label="Пароль">
          <UInput
            v-model="password"
            type="password"
            placeholder="••••••••"
            icon="i-heroicons-key"
            size="lg"
            :trailing="true"
            autocomplete="current-password"
          />
        </UFormField>

        <UButton
          type="submit"
          block
          size="lg"
          label="Войти"
          class="mt-2"
        />
      </form>

      <template #footer>
        <p class="text-center text-sm text-gray-500 dark:text-gray-400">
          Демо-доступ: user@test.com / 123456
        </p>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
const email = ref('user@test.com')
const password = ref('123456')
const { login } = useAuth()
const router = useRouter()

const doLogin = async () => {
  if (!email.value || !password.value) {
    useToast().add({ title: 'Ошибка', description: 'Заполните все поля', color: 'error' })
    return
  }
  try {
    await login(email.value, password.value)
    router.push('/')
  } catch(e) {
    useToast().add({ title: 'Ошибка', description: 'Неверный логин или пароль', color: 'error' })
  }
}
</script>