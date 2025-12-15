<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
const router = useRouter();

// --- STATE ---
const username = ref("mor_2314");
const password = ref("83r5^_");
const isLoading = ref(false);
const errorMessage = ref("");

const handleSubmit = () => {
  isLoading.value = true;
  errorMessage.value = "";

  axios
    .post("https://fakestoreapi.com/auth/login", {
      username: username.value,
      password: password.value,
    })
    .then((response) => {
      authStore.setToken(response.data.token);
      router.push("/dashboard");
    })
    .catch((error) => {
      console.error(error);
      errorMessage.value = "Username atau password salah. Silakan coba lagi.";
    })
    .finally(() => {
      isLoading.value = false;
    });
};
</script>

<template>
  <div class="min-h-[85vh] flex items-center justify-center py-8">
    <div class="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
      <div class="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
        <div class="mb-8">
          <div class="flex items-center gap-2 mb-2">
            <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-blue-200 shadow-lg">F</div>
            <span class="text-xl font-bold text-slate-800 tracking-tight">FakeStore</span>
          </div>
          <h2 class="text-3xl font-extrabold text-slate-900">Welcome Back</h2>
          <p class="text-slate-500 mt-2">Please enter your details to sign in.</p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-1">Username</label>
            <input
              id="username"
              v-model="username"
              type="text"
              class="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-1">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              class="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
              placeholder="Enter your password"
              required
            />
            <div class="flex justify-end mt-2">
              <a href="#" class="text-sm font-medium text-blue-600 hover:text-blue-800">Forgot password?</a>
            </div>
          </div>

          <div v-if="errorMessage" class="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-3.5 px-4 rounded-xl text-white font-bold bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
          >
            <span v-if="isLoading" class="flex items-center">
              <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Signing in...
            </span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="mt-8 text-center text-xs text-slate-400">
          <p class="mb-2">Demo Credentials:</p>
          <code class="bg-slate-100 px-2 py-1 rounded text-slate-600 mx-1">mor_2314</code>
          <code class="bg-slate-100 px-2 py-1 rounded text-slate-600 mx-1">83r5^_</code>
        </div>

        <p class="mt-6 text-center text-sm text-slate-600">Don't have an account? <a href="#" class="font-bold text-blue-600 hover:underline">Register now</a></p>
      </div>

      <div class="hidden md:block w-1/2 relative bg-slate-900">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" alt="Shopping Experience" class="absolute inset-0 w-full h-full object-cover opacity-80" />

        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12 text-white">
          <h3 class="text-3xl font-bold mb-2">Discover New Trends</h3>
          <p class="text-slate-300 text-lg">Join millions of shoppers and find the best deals for your style today.</p>
        </div>
      </div>
    </div>
  </div>
</template>
