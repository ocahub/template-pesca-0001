<script setup lang="ts">
// A marca: o logotipo (imagem) ou o nome em letra de título.
defineProps<{ name: string, logo?: string }>()
</script>

<template>
  <span class="b-brand">
    <img v-if="logo" class="b-brand__img" :src="logo" :alt="name">
    <span v-else class="b-brand__name b-display">{{ name }}</span>
  </span>
</template>
