// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';

// Import komponen sesuai file di src/views
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue'; // buat jika ada
import Home from '../views/Home.vue';
import Foods from '../views/Foods.vue';
import FoodDetail from '../views/FoodDetail.vue';
import Cart from '../views/Cart.vue';
import About from '../views/About.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },
  { path: '/home', name: 'Home', component: Home, meta: { requiresAuth: true } },
  { path: '/foods', name: 'Foods', component: Foods, meta: { requiresAuth: true } },
  { path: '/foods/:id', name: 'FoodDetail', component: FoodDetail, meta: { requiresAuth: true } },
  { path: '/cart', name: 'Cart', component: Cart, meta: { requiresAuth: true } },
  { path: '/about', name: 'About', component: About, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation Guard: proteksi route yang butuh login
router.beforeEach((to, from, next) => {
  const isAuth = localStorage.getItem('auth');

  if (to.meta.requiresAuth && !isAuth) {
    next('/login'); // belum login -> ke login
  } else if (to.path === '/login' && isAuth) {
    next('/home'); // sudah login -> jangan balik ke login
  } else {
    next();
  }
});

export default router;
