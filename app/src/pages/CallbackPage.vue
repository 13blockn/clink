<template>
  <div class="page-layout">
    <NavigationMenu :profileId="profileId"></NavigationMenu>
    <div class="page-layout__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import NavigationMenu from "../components/NavigationMenu.vue";
import { useAxios } from "../axiosPlugin";

const profileId = ref<string | null>(null);
const client = useAxios();

onMounted(async () => {
  try {
    // Should be able to set URL here like I do in Profile.vue
    // I don't think this part is as relevant as setting it in App.vue
    const response = await client.get("/user/info");
    profileId.value = response.data!;
  } catch (error: any) {
    if (error.status === "401") {
      // Potentially handle unauthed users
      profileId.value = null;
    }
    console.error("Error fetching profile ID:", error);
  }
});
</script>
