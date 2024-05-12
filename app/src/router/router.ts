import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import SearchPage from "../pages/Search.vue";
import BrowsePage from "../pages/Browse.vue";
import HomePage from "../pages/HomePage.vue";
import RestaurantView from "../pages/RestaurantView.vue";
import Profile from "../pages/Profile.vue";
import Review from "../pages/Review.vue";
import { authGuard } from "@auth0/auth0-vue";
import CallbackPage from "../pages/CallbackPage.vue";
import NotFoundPage from "../pages/NotFoundPage.vue";
import App from "../App.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", component: App },
  { path: "/home", component: HomePage },
  { path: "/search/:id?", props: true, component: SearchPage },
  { path: "/browse", component: BrowsePage, beforeEnter: authGuard },
  {
    path: "/profile/:id",
    props: true,
    component: Profile,
    beforeEnter: authGuard,
  },
  {
    path: "/profile/:profileId/review/:id",
    component: Review,
    props: true,
    beforeEnter: authGuard,
  },
  {
    path: "/restaurant/:id",
    component: RestaurantView,
    name: "RestaurantView",
    props: true,
  },
  {
    path: "/callback",
    name: "callback",
    component: CallbackPage,
  },
  {
    path: "/:catchAll(.*)",
    name: "Not Found",
    component: NotFoundPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
