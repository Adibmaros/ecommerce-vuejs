<script setup>
import { onMounted } from "vue";
import axios from "axios";
import { useProductsStore } from "@/stores/products";
import { useCartStore } from "@/stores/cart"; // Import Cart

const productsStore = useProductsStore();
const cartStore = useCartStore(); // Init Cart

onMounted(() => {
  if (productsStore.products.length === 0) {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        productsStore.setProducts(response.data);
      })
      .catch((error) => console.error("Gagal ambil data:", error));
  }
});
</script>

<template>
  <div>
    <div class="relative bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl overflow-hidden shadow-xl mb-10">
      <div class="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div class="relative px-8 py-12 sm:px-12 sm:py-16 flex flex-col items-start justify-center text-white">
        <span class="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded mb-4 uppercase tracking-wider">New Season</span>
        <h2 class="text-4xl font-extrabold tracking-tight mb-4">Summer Collection</h2>
        <p class="text-blue-100 text-lg max-w-xl mb-6">Discover the best trends for this summer.</p>
        <button class="bg-white text-blue-700 font-bold py-3 px-8 rounded-full hover:bg-blue-50 transition-colors shadow-lg">Shop Now</button>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row gap-8">
      <aside class="w-full lg:w-64 flex-shrink-0 space-y-8">
        <div>
          <h3 class="font-bold text-slate-900 mb-4 text-lg">Categories</h3>
          <ul class="space-y-2 text-sm text-slate-600">
            <li
              @click="productsStore.setSelectedCategory(null)"
              class="flex items-center justify-between cursor-pointer px-3 py-2 rounded-lg transition-all"
              :class="!productsStore.selectedCategory ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-blue-50 hover:text-blue-600'"
            >
              <span>All Products</span>
              <span class="py-0.5 px-2 rounded-full text-xs" :class="!productsStore.selectedCategory ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-800'">
                {{ productsStore.products.length }}
              </span>
            </li>

            <li
              v-for="category in productsStore.categories"
              :key="category"
              @click="productsStore.setSelectedCategory(category)"
              class="flex items-center justify-between cursor-pointer px-3 py-2 rounded-lg transition-all capitalize"
              :class="productsStore.selectedCategory === category ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-blue-50 hover:text-blue-600'"
            >
              <span>{{ category }}</span>
            </li>
          </ul>
        </div>

        <div class="p-4 bg-blue-50 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-800 mb-2">Newsletter</h4>
          <p class="text-xs text-blue-600 mb-3">Get updates on exclusive offers.</p>
          <input type="email" placeholder="Email" class="w-full text-sm p-2 rounded border border-blue-200 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <button class="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded hover:bg-blue-700 transition-colors">Subscribe</button>
        </div>
      </aside>

      <div class="flex-1">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-slate-800 capitalize">
            {{ productsStore.selectedCategory || "All Products" }}
          </h2>
          <span class="text-sm text-gray-500"> Showing {{ productsStore.filteredProducts.length }} results </span>
        </div>

        <div v-if="productsStore.products.length === 0" class="flex flex-col items-center justify-center py-20">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p class="text-gray-500 animate-pulse">Memuat katalog...</p>
        </div>

        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
          <div v-for="product in productsStore.filteredProducts" :key="product.id" class="group bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
            <button class="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur rounded-full text-gray-400 hover:text-red-500 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </button>

            <div class="h-56 p-6 flex items-center justify-center bg-white relative">
              <img :src="product.image" :alt="product.title" class="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500 will-change-transform" />
            </div>

            <div class="p-5 flex flex-col flex-grow bg-white">
              <span class="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">{{ product.category }}</span>

              <h3 class="text-base font-bold text-slate-800 mb-2 leading-tight line-clamp-2" :title="product.title">
                {{ product.title }}
              </h3>

              <div class="flex items-center mb-3 space-x-1">
                <div class="flex text-yellow-400 text-sm">★★★★☆</div>
                <span class="text-xs text-slate-400">({{ product.rating.count }})</span>
              </div>

              <div class="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                <div class="flex flex-col">
                  <span class="text-xs text-slate-400 line-through">${{ (product.price * 1.2).toFixed(2) }}</span>
                  <span class="text-xl font-bold text-slate-900">${{ product.price }}</span>
                </div>

                <button @click="cartStore.addToCart(product)" class="bg-slate-900 text-white p-3 rounded-xl hover:bg-blue-600 active:scale-95 transition-all shadow-lg shadow-slate-200" title="Add to Cart">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
