// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';

// Import komponen sesuai file di src/views
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue'; 
import Home from '../views/Home.vue';
import Foods from '../views/Foods.vue';
import FoodDetail from '../views/FoodDetail.vue';
import Drinks from '../views/Drinks.vue';
import DrinkDetail from '../views/DrinkDetail.vue';
import Cart from '../views/Cart.vue';
import About from '../views/About.vue';
import Profile from '../views/Profile.vue';        
import SettingsPage from '../views/SettingsPage.vue'; 
import Scan from '../views/Scan.vue';   // ✅ Scan QR Code
import SalesReport from '../views/SalesReport.vue'; // ✅ Tambahkan laporan penjualan

const routes = [
  { path: '/', redirect: '/login' },

  // Auth
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },

  // Pages (butuh login)
  { path: '/home', name: 'Home', component: Home, meta: { requiresAuth: true } },
  { path: '/foods', name: 'Foods', component: Foods, meta: { requiresAuth: true } },
  { path: '/foods/:id', name: 'FoodDetail', component: FoodDetail, meta: { requiresAuth: true } },

  // Minuman
  { path: '/drinks', name: 'Drinks', component: Drinks, meta: { requiresAuth: true } },
  { path: '/drinks/:id', name: 'DrinkDetail', component: DrinkDetail, meta: { requiresAuth: true } },

  // Lainnya
  { path: '/cart', name: 'Cart', component: Cart, meta: { requiresAuth: true } },
  { path: '/about', name: 'About', component: About, meta: { requiresAuth: true } },
  { path: '/profile', name: 'Profile', component: Profile, meta: { requiresAuth: true } },
  { path: '/settings', name: 'Settings', component: SettingsPage, meta: { requiresAuth: true } },

  // ✅ Scan QR Code
  { path: '/scan', name: 'Scan', component: Scan, meta: { requiresAuth: true } },

  // ✅ Laporan Penjualan
  { path: '/sales-report', name: 'SalesReport', component: SalesReport, meta: { requiresAuth: true } },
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
  } else if ((to.path === '/login' || to.path === '/signup') && isAuth) {
    next('/home'); // sudah login -> jangan balik ke login/signup
  } else {
    next();
  }
});

export default router;
