import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import SearchPage from "../pages/Search.vue";
import BrowsePage from "../pages/Browse.vue";
import HomePage from "../pages/HomePage.vue";
import RestaurantView from "../pages/RestaurantView.vue";
import Profile from "../pages/Profile.vue";
import Review from "../pages/Review.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", component: HomePage },
  { path: "/search", component: SearchPage },
  { path: "/browse", component: BrowsePage },
  { path: "/profile", component: Profile },
  { path: "/review/:id", component: Review, props: true },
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
