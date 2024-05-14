<template>
  <div>
    <Toaster />
    <router-view class="router-container"></router-view>
    <NavigationMenu :profileId="profileId"></NavigationMenu>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUpdated, ref } from "vue";
import NavigationMenu from "./components/NavigationMenu.vue";
import { useAxios } from "./axiosPlugin";
import { useAuth0 } from "@auth0/auth0-vue";
import { Toaster } from "@/components/ui/toast";

const profileId = ref<string | null>(null);
const client = useAxios();

const { isAuthenticated } = useAuth0();

onMounted(async () => {
  // Force a 1 second block because isAuthenticated doesn't return true right away. isLoading should work, but was hanging for me.
  // Ideally, I would do all of this on the explicit callback page, but the NavigationMenu is sourced from here
  await new Promise((resolve) => setTimeout(resolve, 1000));
  try {
    if (isAuthenticated.value) {
      const response = await client.post("/user/register");
      profileId.value = response.data!;
    }
  } catch (error: any) {
    if (error.status === "401") {
      // Potentially handle unauthed users
      profileId.value = null;
    }
    console.error("Error fetching profile ID:", error);
  }
});
</script>

<style scoped>
.router-container {
  max-width: 393px;
  max-height: 750px;
  overflow-y: auto;
}
.settings-icon {
  position: fixed;
  top: 20px;
  right: 20px;
  cursor: pointer;
}

.dev-menu {
  position: fixed;
  top: 60px; /* Adjust as needed */
  right: 20px;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
</style>
