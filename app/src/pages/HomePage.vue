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
