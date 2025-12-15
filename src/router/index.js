import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth"; // 1. Import Store Pinia

import Login from "@/views/Login.vue";
import Dashboard from "@/views/Dashboard.vue";
import Home from "@/views/Home.vue";
import UserLayout from "@/components/UserLayout.vue";
import UserSetting from "@/components/UserSetting.vue";
import UserProfile from "@/components/UserProfile.vue";
import Cart from "@/views/Cart.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: Home,
      // Opsional: Jika Home mau dibuat publik, hapus meta ini
      // meta: { hideNavbar: true },
    },
    {
      path: "/user/:id",
      component: UserLayout,
      children: [
        {
          path: "setting",
          component: UserSetting,
        },
        {
          path: "profile",
          component: UserProfile,
        },
      ],
      meta: { requiresAuth: true },
    },
    {
      path: "/login",
      name: "login",
      component: Login,
      // 2. Tandai halaman ini khusus tamu (yang belum login)
      meta: {
        requiresGuest: true,
        hideNavbar: true,
      },
    },
    {
      path: "/dashboard",
      name: "dashboard",
      component: Dashboard,
      // 3. Tandai halaman ini butuh login (PROTECTED)
      meta: { requiresAuth: true },
    },
    {
      path: "/cart",
      name: "cart",
      component: Cart,
      meta: { requiresAuth: true }, // Proteksi jika perlu
    },
    // rute not found (404)
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
});

// 4. NAVIGATION GUARD (Satpam)
// router/index.js (Bagian beforeEach)

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  // Cek apakah route ini ATAU parent-nya punya meta requiresAuth
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);

  // Cek apakah route ini ATAU parent-nya punya meta requiresGuest
  const requiresGuest = to.matched.some((record) => record.meta.requiresGuest);

  // CASE A: Butuh Auth tapi belum login
  if (requiresAuth && !authStore.isLoggedIn) {
    next({ name: "login" });
  }

  // CASE B: Halaman Tamu tapi sudah login
  else if (requiresGuest && authStore.isLoggedIn) {
    next({ name: "dashboard" });
  }

  // CASE C: Aman
  else {
    next();
  }
});

export default router;
