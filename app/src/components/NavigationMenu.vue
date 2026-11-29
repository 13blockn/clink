<script setup lang="ts">
import { useAuth0 } from "@auth0/auth0-vue";

const props = defineProps<{
  profileId: string | null;
}>();

// I should be able to check if Profile ID is present, but for some reason the binding doesn't seem to work.
const { isAuthenticated } = useAuth0();
</script>
<template>
  <nav class="navbar" aria-label="Main">
    <ul class="nav-list">
      <li>
        <router-link v-if="isAuthenticated" :to="`/search/${$props.profileId}`"
          >Search</router-link
        >
        <router-link v-else :to="`/search/`">Search</router-link>
      </li>
      <li><router-link to="/browse">Browse</router-link></li>
      <li>
        <router-link v-if="isAuthenticated" :to="`/profile/${props.profileId}`"
          >Profile</router-link
        >
        <router-link v-else :to="`/home/`">Login</router-link>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  flex-shrink: 0;
  height: var(--nav-height);
  border-top: var(--border-default);
  background: var(--color-bg);
}

.nav-list {
  display: flex;
  flex: 1;
  margin: 0;
  padding: 0 var(--space-2);
  list-style: none;
}

.nav-list li {
  display: flex;
  flex: 1;
}

.nav-list li a {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  margin: var(--space-2) var(--space-1);
  border-radius: var(--radius);
  color: var(--color-text-muted);
  font: 500 15px/20px var(--font-sans);
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.nav-list li a:hover {
  color: var(--color-text);
  background: var(--color-surface-hover);
}

.nav-list li a.router-link-active {
  color: var(--color-primary);
  background: var(--color-primary-tint);
  font-weight: 600;
}
</style>
