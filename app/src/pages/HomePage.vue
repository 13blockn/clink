<template>
  <div class="home-page-container">
    <h1 class="title">Welcome to Clink</h1>
    <p class="description">Discover and review cocktails at Chicago bars.</p>
    <FullButton
      v-if="!isAuthenticated"
      :onClick="login"
      label="Log In"
    ></FullButton>
    <FullButton v-else :onClick="logout" label="Log Out"></FullButton>
    <button type="button" class="btn btn-secondary btn-block" @click="signUp">
      Sign Up
    </button>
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
  margin: 0;
  color: var(--color-text);

  font: var(--text-page-title);
}

.description {
  margin: 0 0 var(--space-3);
  color: var(--color-text-muted);
  font: var(--text-body);
}
</style>
