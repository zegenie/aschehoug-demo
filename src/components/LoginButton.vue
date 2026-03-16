<script setup lang="ts">
import { useAuth0 } from '@auth0/auth0-vue'
import { Button } from 'primevue'

const { loginWithRedirect, isLoading } = useAuth0()

const handleLogin = () => {
  loginWithRedirect()
}
</script>

<template>
  <Button
      @click="handleLogin"
      class="button login"
      :disabled="isLoading"
  >
    {{ isLoading ? 'Loading...' : 'Log In' }}
  </Button>
</template>
