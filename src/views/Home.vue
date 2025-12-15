<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();
const trendingProducts = ref([]);
const isLoading = ref(true);

// Mengambil 4 produk saja untuk preview
onMounted(() => {
  axios
    .get("https://fakestoreapi.com/products?limit=4")
    .then((response) => {
      trendingProducts.value = response.data;
    })
    .catch((err) => console.error(err))
    .finally(() => {
      isLoading.value = false;
    });
});

const goToLogin = () => router.push("/login");
</script>

<template>
  <div class="bg-white">
    <section class="relative bg-slate-900 text-white overflow-hidden rounded-3xl mx-4 sm:mx-0 mt-4 sm:mt-0">
      <div class="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" alt="Fashion Hero" class="w-full h-full object-cover opacity-40" />
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center text-center">
        <span class="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">New Arrivals 2024</span>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Level Up Your Style <br class="hidden sm:block" />
          with <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">FakeStore</span>
        </h1>
        <p class="text-lg sm:text-xl text-slate-200 max-w-2xl mb-10">Discover the latest trends in fashion, electronics, and jewelry. Premium quality products at prices you'll love.</p>
        <div class="flex flex-col sm:flex-row gap-4">
          <button @click="goToLogin" class="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors shadow-lg">Shop Now</button>
          <button class="px-8 py-3 rounded-full font-bold border border-white text-white hover:bg-white/10 transition-colors">Learn More</button>
        </div>
      </div>
    </section>

    <section class="py-16 bg-slate-50 border-y border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">Quality Guarantee</h3>
            <p class="text-slate-500 text-sm">Every product is verified for quality before shipping.</p>
          </div>

          <div class="p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
            <div class="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">Fast Delivery</h3>
            <p class="text-slate-500 text-sm">Get your order delivered within 2-3 business days.</p>
          </div>

          <div class="p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
            <div class="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">Secure Payment</h3>
            <p class="text-slate-500 text-sm">100% secure payment with multiple gateways.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl font-extrabold text-slate-900 mb-8 text-center">Shop by Category</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="group relative h-64 rounded-2xl overflow-hidden cursor-pointer">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">
            <h3 class="text-white text-2xl font-bold tracking-wider">Electronics</h3>
          </div>
        </div>

        <div class="group relative h-64 rounded-2xl overflow-hidden cursor-pointer">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">
            <h3 class="text-white text-2xl font-bold tracking-wider">Women's Fashion</h3>
          </div>
        </div>

        <div class="group relative h-64 sm:col-span-2 lg:col-span-1 rounded-2xl overflow-hidden cursor-pointer">
          <img src="https://images.unsplash.com/photo-1617038220319-88af15286a7e?q=80&w=1974&auto=format&fit=crop" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
          <div class="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">
            <h3 class="text-white text-2xl font-bold tracking-wider">Men's Style</h3>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-3xl font-extrabold text-slate-900">Trending Now</h2>
            <p class="text-slate-500 mt-2">Hot picks selected just for you.</p>
          </div>
          <button @click="goToLogin" class="text-blue-600 font-semibold hover:text-blue-800 flex items-center">View All <span class="ml-1">→</span></button>
        </div>

        <div v-if="isLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="n in 4" :key="n" class="h-80 bg-slate-200 rounded-xl animate-pulse"></div>
        </div>

        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="product in trendingProducts" :key="product.id" class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300">
            <div class="h-48 p-6 flex items-center justify-center">
              <img :src="product.image" class="h-full w-full object-contain" />
            </div>
            <div class="p-4">
              <h4 class="font-bold text-slate-800 truncate mb-1">{{ product.title }}</h4>
              <p class="text-green-600 font-bold">${{ product.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-blue-600 rounded-3xl p-8 sm:p-16 text-center text-white relative overflow-hidden">
        <div class="absolute top-0 left-0 -ml-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        <div class="absolute bottom-0 right-0 -mr-10 -mb-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

        <h2 class="text-3xl sm:text-4xl font-extrabold mb-4 relative z-10">Ready to start shopping?</h2>
        <p class="text-blue-100 text-lg mb-8 max-w-2xl mx-auto relative z-10">Join thousands of happy customers. Create an account today and get <span class="font-bold text-yellow-300">20% OFF</span> your first order!</p>
        <button @click="goToLogin" class="bg-white text-blue-600 font-bold py-3 px-10 rounded-full shadow-lg hover:bg-slate-100 hover:scale-105 transition-transform relative z-10">Get Started</button>
      </div>
    </section>
  </div>
</template>
