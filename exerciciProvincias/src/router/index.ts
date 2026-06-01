import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Exercici1View from '../views/Exercici1View.vue'
import Exercici2View from '../views/Exercici2View.vue'
import Exercici3View from '../views/Exercici3View.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/exercici1',
      name: 'exercici1',
      component: Exercici1View,
    },
    {
      path: '/exercici2',
      name: 'exercici2',
      component: Exercici2View,
    },
    {
      path: '/exercici3',
      name: 'exercici3',
      component: Exercici3View,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
