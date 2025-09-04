export default defineNuxtRouteMiddleware((to, from) => {
  // Exemplo de middleware de autenticação
  const isAuthenticated = false // Substituir pela lógica real
  
  if (!isAuthenticated) {
    return navigateTo('/login')
  }
})
