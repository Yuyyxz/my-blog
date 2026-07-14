<template>
  <nav class="flex items-center gap-2 text-sm">
    <router-link
      v-for="(item, index) in items"
      :key="index"
      :to="item.to || '#'"
      :class="[
        'transition-colors duration-200',
        index === items.length - 1
          ? 'text-gray-100 font-medium'
          : 'text-gray-500 hover:text-gray-300'
      ]"
    >
      {{ item.label }}
    </router-link>
    <span v-if="separator" class="text-gray-600 mx-1">{{ separator }}</span>
  </nav>
</template>

<script setup>
defineProps({
  items: { type: Array, required: true },
  separator: { type: String, default: '/' }
})
</script>
