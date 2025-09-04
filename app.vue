<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Nuxt Template Pro',
  ogTitle: 'Nuxt Template Pro',
  description: 'Template Nuxt.js profissional com melhores práticas',
  ogDescription: 'Template Nuxt.js profissional com melhores práticas',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image'
})
</script>
