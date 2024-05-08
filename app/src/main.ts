import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router/router";
import "@radix-ui/themes/styles.css";
import "./tailwind.css";
import { createAuth0 } from "@auth0/auth0-vue";

const app = createApp(App).use(router);
app.use(
  createAuth0({
    domain: "dev-q4kq0tofzhsx8bg4.us.auth0.com", // Try to grab from .env if possible
    clientId: "oFZKTIdbXyW4JydYD7KFmo4SNDzYrUrk",
    authorizationParams: {
      redirect_uri: window.location.origin,
      audience: "http://localhost:3000",
    },
  }),
);
app.mount("#app");
