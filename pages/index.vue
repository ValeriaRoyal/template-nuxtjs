<template>
  <div class="space-y-8">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">
        Nuxt Template Pro
      </h1>
      <p class="text-xl text-gray-600 mb-8">
        Template profissional com melhores práticas
      </p>
      <div class="flex gap-4 justify-center">
        <UiButton variant="primary" @click="handleGetStarted">
          Começar
        </UiButton>
        <UiButton variant="secondary" @click="handleLearnMore">
          Saiba Mais
        </UiButton>
      </div>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <FeatureCard
        title="TypeScript"
        description="Tipagem estática para maior segurança"
        icon="🔷"
      />
      <FeatureCard
        title="Tailwind CSS"
        description="Framework CSS utilitário moderno"
        icon="🎨"
      />
      <FeatureCard
        title="ESLint + Prettier"
        description="Qualidade e formatação de código"
        icon="✨"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const handleGetStarted = () => {
  navigateTo('/docs')
}

const handleLearnMore = () => {
  navigateTo('/about')
}
</script>
