<script setup lang="ts">
// Redes: chamada com o @ do Instagram, botões para Instagram e YouTube e uma grade de fotos
// (cada uma pode levar a um post; as de vídeo ganham o ▶).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const insta = company.instagramUrl
</script>

<template>
  <section :id="p.anchor || undefined" class="b-sec">
    <div class="b-wrap">
      <SectionHead :p="p">
        <div class="b-actions">
          <a v-if="insta && (p.instagramButton || editing)" class="b-btn b-btn--brand" :href="insta" target="_blank" rel="noopener"><RhText path="instagramButton" :value="p.instagramButton" ph="Seguir no Instagram" /></a>
          <a v-if="p.youtube" class="b-btn b-btn--yt" :href="p.youtube" target="_blank" rel="noopener">▶ <RhText path="youtubeButton" :value="p.youtubeButton" ph="YouTube" /></a>
        </div>
      </SectionHead>
      <div class="b-insta">
        <component :is="ph.link || insta ? 'a' : 'div'" v-for="(ph, i) in p.photos" :key="i" :href="ph.link || insta || undefined" target="_blank" rel="noopener">
          <img v-if="ph.image" :src="ph.image" :alt="ph.imageAlt || ''" loading="lazy">
          <span v-if="ph.video === 'sim'" class="b-insta__play" aria-label="Vídeo">▶</span>
        </component>
      </div>
    </div>
  </section>
</template>
