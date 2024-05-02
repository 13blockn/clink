import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router/router";
import "@radix-ui/themes/styles.css";
import "./tailwind.css";

createApp(App).use(router).mount("#app");
