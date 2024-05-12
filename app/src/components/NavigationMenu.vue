<script setup lang="ts">
const props = defineProps<{
  profileId: string | null;
}>();
</script>
<template>
  <nav class="navbar">
    <ul class="nav-list">
      <li>
        <router-link v-if="props.profileId" :to="`/search/${$props.profileId}`"
          >Search</router-link
        >
        <router-link v-else :to="`/search/`">Search</router-link>
      </li>
      <li><router-link to="/browse">Browse</router-link></li>
      <li>
        <router-link v-if="$props.profileId" :to="`/profile/${props.profileId}`"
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
  height: var(--Space-9, 64px);
  align-items: flex-start;
  flex-shrink: 0;
  align-self: stretch;

  border-top: 1px solid var(--Neutral-color-Neutral-4, #ebebef);
  background: rgba(255, 255, 255, 0);
}

.nav-list {
  display: flex;
  align-items: center;
  flex: 1 0 0;
  align-self: stretch;
  padding-inline-start: 0px;
}

.nav-list li {
  display: flex;
  padding: 0px var(--Space-4, 16px);
  justify-content: center;
  align-items: center;
  flex: 1 0 0;
  align-self: stretch;
}

.nav-list li a {
  color: var(--Neutral-color-Neutral-12, #1c2024);

  /* Typography/3/Medium */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 510;
  line-height: 24px; /* 150% */
}

.nav-list li a:hover {
  text-decoration: underline;
}
</style>
