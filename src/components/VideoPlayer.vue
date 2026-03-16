<script setup lang="ts">
import { VideoPlayer } from '@videojs-player/vue'
import 'video.js/dist/video-js.css'

</script>

<template>
  <VideoPlayer
      src="/your-path/video.mp4"
      poster="/your-path/poster.jpg"
      controls
      :loop="true"
      :volume="0.6"
  />
</template>

<style scoped>

</style>