import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import SearchPage from "../pages/Search.vue";
import BrowsePage from "../pages/Browse.vue";
import Account from "../pages/Account.vue";
import HomePage from "../pages/HomePage.vue";
import RestaurantView from "../pages/RestaurantView.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", component: HomePage },
  { path: "/search", component: SearchPage },
  { path: "/browse", component: BrowsePage },
  { path: "/account", component: Account },
  {
    path: "/restaurant/:id",
    component: RestaurantView,
    name: "RestaurantView",
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
