<script setup lang="ts">
// Ícones de traço das faixas de benefícios (a lista de nomes está no template.json).
defineProps<{ name: string }>()
</script>

<template>
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'fabrica'"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" /></template>
    <template v-else-if="name === 'caminhao'"><path d="M1 6h13v10H1zM14 10h4l3 3v3h-7" /><circle cx="5.5" cy="18" r="2" /><circle cx="17.5" cy="18" r="2" /></template>
    <template v-else-if="name === 'pix'"><path d="m12 3 3 3-3 3-3-3zM6 9l3 3-3 3-3-3zM18 9l3 3-3 3-3-3zM12 15l3 3-3 3-3-3z" /></template>
    <template v-else-if="name === 'cartao'"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></template>
    <template v-else-if="name === 'local'"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></template>
    <template v-else-if="name === 'escudo'"><path d="M12 3 4 6v6c0 4.6 3.4 8.3 8 9 4.6-.7 8-4.4 8-9V6z" /><path d="m9 12 2 2 4-4" /></template>
    <template v-else-if="name === 'troca'"><path d="M4 7h13l-3-3M20 17H7l3 3" /></template>
    <template v-else-if="name === 'anzol'"><path d="M15 3v11a6 6 0 1 1-12 0v-2l-2 2" /><circle cx="15" cy="3" r="1" /></template>
    <template v-else-if="name === 'peixe'"><path d="M2 12c3-5 9-7 14-4l5-3v14l-5-3c-5 3-11 1-14-4Z" /><circle cx="8" cy="11" r="1" fill="currentColor" /></template>
    <template v-else-if="name === 'relogio'"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></template>
    <template v-else-if="name === 'estrela'"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></template>
    <template v-else-if="name === 'presente'"><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S10 8 12 8c2 0 6 1 6-1.5S14 4 12 8Z" /></template>
    <template v-else><path d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" /><path d="M9 12l2 2 4-4" /></template>
  </svg>
</template>
