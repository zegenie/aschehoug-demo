<script setup lang="ts">
import { useAuth0 } from '@auth0/auth0-vue'
import LoginButton from '@/components/LoginButton.vue'
import LogoutButton from '@/components/LogoutButton.vue'
import UserProfile from '@/components/UserProfile.vue'
import VideoPlayer from '@/components/VideoPlayer.vue';

const { isAuthenticated, isLoading, error } = useAuth0()
</script>

<template>
  <div class="app-container">
    <div v-if="isLoading" class="loading-state">
      <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i>
    </div>

    <div v-else-if="error" class="error-state">
      <div class="error-title">Oops!</div>
      <div class="error-message">Something went wrong</div>
      <div class="error-sub-message">{{ error.message }}</div>
    </div>

    <div v-else class="main-card-wrapper">
      <div v-if="isAuthenticated" class="logged-in-section">
        <UserProfile />
        <VideoPlayer />
        <LogoutButton />
      </div>

      <div v-else class="bg-surface-0 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20">
        <div class="text-surface-700 dark:text-surface-100 text-center flex flex-col items-center gap-4">
          <div class="text-surface-900 dark:text-surface-0 font-bold text-4xl leading-tight">{{ $t("logInToAccess") }}</div>
          <LoginButton />
        </div>
      </div>

    </div>
  </div>
</template>
