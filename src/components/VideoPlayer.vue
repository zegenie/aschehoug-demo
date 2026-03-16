<script setup lang="ts">
import { ref } from 'vue'
import { FileUpload } from "primevue";
import type { FileUploadSelectEvent } from "primevue";
const videoSrc = ref('')
const videoSource = ref<string | ArrayBuffer | null | undefined>(null)

const onFileSelect = (event: FileUploadSelectEvent): void => {
  const file = event.files[0]
  videoSrc.value = URL.createObjectURL(file)
  const reader = new FileReader();
  reader.onload = (e) => {
    videoSource.value = e.target?.result
  };
  reader.readAsDataURL(file);
}
</script>

<template>
  <video
      v-if="videoSrc"
      :src="videoSrc"
      controls
      :loop="true"
      width="600"
  />
  <div class="card flex flex-col items-center gap-6">
    <FileUpload mode="basic" customUpload @select="onFileSelect" auto severity="secondary" class="p-button-outlined" :chooseLabel="videoSrc ? $t('chooseAgain') : $t('choose')" />
  </div>
</template>