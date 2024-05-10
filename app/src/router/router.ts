import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import SearchPage from "../pages/Search.vue";
import BrowsePage from "../pages/Browse.vue";
import HomePage from "../pages/HomePage.vue";
import RestaurantView from "../pages/RestaurantView.vue";
import Profile from "../pages/Profile.vue";
import Review from "../pages/Review.vue";
import { authGuard } from "@auth0/auth0-vue";

const routes: RouteRecordRaw[] = [
  { path: "/", component: HomePage },
  { path: "/search", component: SearchPage, beforeEnter: authGuard },
  { path: "/browse", component: BrowsePage, beforeEnter: authGuard },
  { path: "/profile/:id", component: Profile, beforeEnter: authGuard },
  {
    path: "/review/:id",
    component: Review,
    props: true,
    beforeEnter: authGuard,
  },
  {
    path: "/restaurant/:id",
    component: RestaurantView,
    name: "RestaurantView",
    props: true,
    beforeEnter: authGuard,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
