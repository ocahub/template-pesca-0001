<script setup lang="ts">
// Busca no cabeçalho: filtra os produtos da loja pelo nome enquanto digita (sem ir ao servidor
// a cada letra). Enter abre o primeiro; "ver todos" leva à loja.
const props = defineProps<{ placeholder?: string }>()
const { items } = useShopProducts()
const links = useRhLinks()
const q = ref('')
const open = ref(false)
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const found = computed(() => {
  const words = norm(q.value).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return items.value.filter(p => words.every(w => norm(p.name).includes(w))).slice(0, 6)
})
function go() {
  const first = found.value[0]
  if (first) navigateTo(links.product(first.slug))
  open.value = false
}
// Fecha depois do clique num resultado (o blur vem antes do clique).
function close() { setTimeout(() => { open.value = false }, 180) }
const route = useRoute()
watch(() => route.fullPath, () => { q.value = ''; open.value = false })
</script>

<template>
  <form class="b-search" role="search" @submit.prevent="go">
    <input v-model="q" type="search" :placeholder="props.placeholder || 'Buscar produtos'" aria-label="Buscar produtos" autocomplete="off" @focus="open = true" @blur="close">
    <button type="submit" aria-label="Buscar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></button>
    <div v-if="open && q.trim()" class="b-search__drop">
      <NuxtLink v-for="p in found" :key="p.id" :to="links.product(p.slug)" class="b-search__item">
        <img v-if="shopImage(p)" :src="shopImage(p)" alt="" width="44" height="44">
        <span>{{ p.name }}</span>
      </NuxtLink>
      <p v-if="!found.length" class="b-search__none">Nada com “{{ q }}”.</p>
      <NuxtLink to="/loja" class="b-search__all">Ver todos os produtos →</NuxtLink>
    </div>
  </form>
</template>
