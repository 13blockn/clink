import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router/router";
import "@radix-ui/themes/styles.css";
import "./tailwind.css";
import { createAuth0, useAuth0 } from "@auth0/auth0-vue";
import axiosPlugin, { setAuthorizationHeader } from "./axiosPlugin";

const app = createApp(App).use(router);

const auth0 = createAuth0({
  domain: "dev-q4kq0tofzhsx8bg4.us.auth0.com", // Try to grab from .env if possible
  clientId: "oFZKTIdbXyW4JydYD7KFmo4SNDzYrUrk",
  authorizationParams: {
    redirect_uri: window.location.origin,
    audience: import.meta.env.VITE_SERVICE_URL,
  },
});
app.use(auth0);

// Set token on all requests. Set header here so I can use auth0 hooks.
app.use(axiosPlugin);
const accessToken = await auth0.getAccessTokenSilently();
console.log(`main.ts ${accessToken}`);
setAuthorizationHeader(accessToken);

// const { auth } = useAuth0();

// auth.isAuthenticated.subscribe((isAuthenticated: boolean) => {
//   if (isAuthenticated) {
//     const accessToken = auth.token.access_token;
//     console.log(`main.ts access token: ${accessToken}`);
//     axiosPlugin.setAuthorizationHeader(accessToken);
//   }
// });
app.mount("#app");
