import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import SearchPage from "../pages/Search.vue";
import BrowsePage from "../pages/Browse.vue";
import Account from "../pages/Account.vue";
import HomePage from "../pages/HomePage.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", component: HomePage },
  { path: "/search", component: SearchPage },
  { path: "/browse", component: BrowsePage },
  { path: "/account", component: Account },
  //{ path: "/restaurant", component: RestaurantView, name: "RestaurantView", props: true },
  // This doesn't work because props is only a string or number and I don't want to stringify the result
  // Creating restaurant view as child component instead
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
