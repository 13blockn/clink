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
    <button @click="signUp">Sign Up</button>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { useAuth0 } from "@auth0/auth0-vue";
import FullButton from "../components/FullButton.vue";

export default defineComponent({
  components: {
    FullButton,
  },
  setup() {
    const { loginWithRedirect, logout, user, isAuthenticated } = useAuth0();
    const isNewAccount = ref(false); // New account flag

    const login = () => {
      // Redirect to Auth0 login page
      loginWithRedirect({
        appState: { isNewAccount: true },
      });
    };

    const signUp = () => {
      loginWithRedirect({
        authorizationParams: {
          screen_hint: "signup",
        },
      });
    };

    return {
      login,
      logout,
      signUp,
      user,
      isAuthenticated,
      isNewAccount,
    };
  },
});
</script>

<style scoped>
.home-page-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  gap: var(--space-3);
  padding: var(--space-6) var(--gutter);
  text-align: center;
}

.title {
  color: var(--color-text);

  font: var(--text-page-title);
}

.description {
  margin-bottom: var(--space-3);
  color: var(--color-text-muted);
  font: var(--text-body);
}
</style>
