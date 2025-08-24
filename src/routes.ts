import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/views/Home.vue'),
  },
  {
    path: '/hello-world',
    component: () => import('@/components/HelloWorld.vue'),
  },
  {
    path: '/hello-world2',
    component: () => import('@/components/HelloWorld.vue'),
  },
];

export const navs = routes.slice(1);

export const router = createRouter({
  routes,
  history: createWebHistory(),
});
