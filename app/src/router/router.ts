import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import SearchPage from '../pages/Search.vue';
import BrowsePage from '../pages/Browse.vue';
import Account from '../pages/Account.vue';
import HelloWorld from '../components/HelloWorld.vue';

const routes: RouteRecordRaw[] = [
  { path: '/', component: HelloWorld },
  { path: '/search', component: SearchPage },
  { path: '/browse', component: BrowsePage },
  { path: '/account', component: Account },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
