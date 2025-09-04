<template>
  <footer class="bg-gray-900 text-white mt-16">
    <div class="container mx-auto px-4 py-8">
      <div class="text-center">
        <p class="text-gray-400">
          © {{ currentYear }} Template Pro. Desenvolvido com ❤️ usando Nuxt.js
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>
