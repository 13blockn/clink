<template>
  <div class="home-page-container">
    <div class="title">Welcome to clink</div>
    <div class="description">This app does cool things</div>
    <FullButton
      v-if="!isAuthenticated"
      :onClick="login"
      label="Log In"
    ></FullButton>
    <FullButton v-else :onClick="logout" label="Log Out"></FullButton>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useAuth0 } from "@auth0/auth0-vue";
import FullButton from "../components/FullButton.vue";

export default defineComponent({
  components: {
    FullButton,
  },
  setup() {
    const { loginWithRedirect, logout, user, isAuthenticated } = useAuth0();

    return {
      login: loginWithRedirect,
      logout,
      user,
      isAuthenticated,
    };
  },
});
</script>

<style>
.home-page-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title {
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/5/Bold */
  font-family: "SF Pro";
  font-size: 40px;
  font-style: normal;
  font-weight: 700;
  line-height: 56px;
  letter-spacing: -0.16px;
}

.description {
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/5/Bold */
  font-family: "SF Pro";
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: 28px; /* 140% */
  letter-spacing: -0.08px;
}
</style>
