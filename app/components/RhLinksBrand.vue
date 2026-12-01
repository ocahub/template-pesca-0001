<script setup lang="ts">
// A marca da página /links (kit, 00050): a mesma do cabeçalho.
const { global } = useRhSite()
const store = useRhStore()
const company = useRhCompany()
const p = computed(() => (global('header')?.props ?? {}) as Record<string, any>)
const logo = computed(() => p.value.logoImage || store.value?.logoUrl || '')
const name = computed(() => company.text(p.value.logo) || store.value?.name || '')
</script>

<template>
  <div class="b-links-brand"><BrandLogo :name="name" :logo="logo" /></div>
</template>
