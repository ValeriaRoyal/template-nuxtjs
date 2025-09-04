export const useApi = () => {
  const config = useRuntimeConfig()
  
  const api = $fetch.create({
    baseURL: config.public.apiBase,
    onRequest({ request, options }) {
      // Add auth headers, etc.
      console.log('[fetch request]', request, options)
    },
    onRequestError({ request, options, error }) {
      console.log('[fetch request error]', request, error)
    },
    onResponse({ request, response, options }) {
      console.log('[fetch response]', request, response.status, response.body)
    },
    onResponseError({ request, response, options }) {
      console.log('[fetch response error]', request, response.status, response.body)
    }
  })
  
  return {
    api
  }
}
