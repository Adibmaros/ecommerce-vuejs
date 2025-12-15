<script setup>
import { RouterView, useRoute } from "vue-router";
import Navbar from "@/components/Navbar.vue";

const route = useRoute();
</script>

<template>
  <div class="min-h-screen bg-slate-50 font-sans text-slate-900">
    <Navbar v-if="!route.meta.hideNavbar" />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <RouterView />
    </main>

    <footer v-if="!route.meta.hideNavbar" class="bg-white border-t border-slate-200 mt-auto">
      <div class="max-w-7xl mx-auto py-8 px-4 text-center text-slate-500 text-sm">&copy; 2024 FakeStore Commerce. All rights reserved.</div>
    </footer>
  </div>
</template>
