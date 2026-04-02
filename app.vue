<template>
  <UApp
    :toaster="{
      position: 'top-right',
      duration: 5000,
      progress: false,
      expand: true,
      class: 'mt-16',
    }"
  >
    <div>
      <NuxtPage :key="$route.fullPath"/>
    </div>
  </UApp>
</template>