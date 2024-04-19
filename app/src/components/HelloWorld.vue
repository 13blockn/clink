<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";

const message = ref("Loading");

// TODO: Add environment variables
onMounted(async () => {
  try {
    const response = await axios.get(import.meta.env.VITE_SERVICE_URL);
    message.value = response.data;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
});
</script>

<template>
  <h1>{{ message }}</h1>
</template>

<style scoped></style>
