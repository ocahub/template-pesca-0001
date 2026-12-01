<script setup lang="ts">
// "Adicionado ao carrinho" no alto da tela, depois de comprar pelo cartão.
const toast = useShopToast()
const links = useRhLinks()
let timer: ReturnType<typeof setTimeout> | undefined
watch(toast, (t) => {
  clearTimeout(timer)
  if (t) timer = setTimeout(() => { toast.value = null }, 3200)
})
</script>

<template>
  <Transition name="b-toast">
    <div v-if="toast" class="b-toast" role="status">
      <img v-if="toast.image" :src="toast.image" alt="" width="44" height="44">
      <div><b>Adicionado ao carrinho</b><span>{{ toast.name }}</span></div>
      <NuxtLink :to="links.cart()" class="b-toast__go">Ver carrinho</NuxtLink>
    </div>
  </Transition>
</template>
