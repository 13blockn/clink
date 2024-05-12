<template>
  <div class="page-layout">
    <NavigationMenu :profileId="profileId"></NavigationMenu>
    Redirect page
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
    // This does get hit but I think it's a different NavMenu then what's in App.vue.
    // Therefore, the profile is still null. The URL that's about to be clicked on before authing is null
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
