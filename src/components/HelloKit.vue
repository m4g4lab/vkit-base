<script setup lang="ts">
defineProps<{ msg: string }>()
</script>

<template>
  <div class="flex items-center justify-center h-screen">
    <h1 class="text-red-500">{{ msg }}</h1>
    <i-lucide-heart class="w-10 h-10 text-violet ml-2" />
  </div>
</template>

