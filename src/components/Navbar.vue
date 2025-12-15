<script setup>
import { RouterLink, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart"; // 1. Import Cart Store

const authStore = useAuthStore();
const cartStore = useCartStore(); // 2. Panggil Store
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push("/login");
};
</script>

<template>
  <nav class="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center gap-8">
        <div class="flex-shrink-0 flex items-center">
          <RouterLink to="/" class="flex items-center gap-2 group">
            <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:bg-blue-700 transition">F</div>
            <span class="text-xl font-bold text-slate-800 tracking-tight group-hover:text-blue-600 transition">FakeStore</span>
          </RouterLink>
        </div>

        <div class="hidden md:flex flex-1 max-w-lg relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </span>
          <input
            type="text"
            class="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-full leading-5 bg-slate-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
            placeholder="Search for products, brands and more..."
          />
        </div>

        <div class="flex items-center space-x-4">
          <template v-if="authStore.isLoggedIn">
            <RouterLink to="/cart" class="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>

              <span v-if="cartStore.totalItems > 0" class="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center ring-2 ring-white animate-bounce-short">
                {{ cartStore.totalItems }}
              </span>
            </RouterLink>

            <div class="hidden sm:flex items-center gap-3 pl-4 border-l border-slate-200">
              <span class="text-sm font-medium text-slate-700">Hi, Member</span>
              <button @click="handleLogout" class="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">Logout</button>
            </div>
          </template>

          <template v-else>
            <RouterLink to="/login" class="text-slate-600 hover:text-blue-600 font-medium text-sm">Login</RouterLink>
            <RouterLink to="/register" class="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-full text-sm font-medium transition-shadow hover:shadow-lg">Register</RouterLink>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Animasi kecil saat badge muncul/berubah */
@keyframes bounce-short {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}
.animate-bounce-short {
  animation: bounce-short 0.3s ease-in-out;
}
</style>
