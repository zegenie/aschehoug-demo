<script setup lang="ts">
import { useAuth0 } from '@auth0/auth0-vue'

const { user, isAuthenticated, isLoading } = useAuth0()

</script>

<template>
  <div v-if="isLoading" class="loading-text">
    <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i>
  </div>
  <div
      v-else-if="isAuthenticated && user"
      class="profile-container"
  >
    <h2 class="profile-info">
      {{ $t('hello', { name: user.name })  }}
    </h2>
  </div>
</template>
