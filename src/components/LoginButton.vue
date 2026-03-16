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
    <i class="pi pi-spin pi-spinner" style="font-size: 2rem" v-if="isLoading"></i>
    {{ $t("logIn") }}
  </Button>
</template>
