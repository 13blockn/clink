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

// const { isAuthenticated } = useAuth0();
// We're not actually redirecting to here because the navigation menu that's used by the app is in App.vue
onMounted(async () => {
  try {
    // Attempt to register user on login in case it was a signup
    console.log("Callback reached");
    const response = await client.post("/user/register");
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
