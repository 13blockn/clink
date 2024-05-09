import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router/router";
import "@radix-ui/themes/styles.css";
import "./tailwind.css";
import axiosPlugin from "./axiosPlugin";
import { auth0 } from "./auth0Plugin";

const app = createApp(App).use(router);
app.use(auth0);
app.use(axiosPlugin); // I'm not properly utilizing $axios in my vue components so this is roughly a no-op
app.mount("#app");
