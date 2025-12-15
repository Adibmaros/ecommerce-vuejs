<script setup>
import { useCartStore } from "@/stores/cart";
import { useRouter } from "vue-router";

const cartStore = useCartStore();
const router = useRouter();
</script>

<template>
  <div class="max-w-4xl mx-auto py-10 px-4">
    <h1 class="text-3xl font-bold mb-8 text-slate-800">Shopping Cart</h1>

    <div v-if="cartStore.items.length === 0" class="text-center py-20 bg-white rounded-xl shadow border border-slate-100">
      <div class="text-6xl mb-4">🛒</div>
      <h2 class="text-xl font-bold text-slate-600 mb-2">Keranjang Anda Kosong</h2>
      <p class="text-slate-400 mb-6">Yuk, mulai belanja barang-barang menarik!</p>
      <button @click="router.push('/dashboard')" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Kembali Belanja</button>
    </div>

    <div v-else class="flex flex-col lg:flex-row gap-8">
      <div class="flex-1 space-y-4">
        <div v-for="item in cartStore.items" :key="item.id" class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div class="w-20 h-20 flex-shrink-0 bg-gray-50 rounded-lg p-2">
            <img :src="item.image" :alt="item.title" class="w-full h-full object-contain mix-blend-multiply" />
          </div>

          <div class="flex-1">
            <h3 class="font-bold text-slate-800 line-clamp-1">{{ item.title }}</h3>
            <p class="text-blue-600 font-bold">${{ item.price }}</p>
          </div>

          <div class="flex items-center gap-3">
            <button @click="cartStore.decreaseQuantity(item.id)" class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-slate-600">-</button>
            <span class="w-8 text-center font-medium">{{ item.quantity }}</span>
            <button @click="cartStore.addToCart(item)" class="w-8 h-8 rounded-full bg-blue-100 hover:bg-blue-200 flex items-center justify-center font-bold text-blue-600">+</button>
          </div>

          <button @click="cartStore.removeFromCart(item.id)" class="text-red-400 hover:text-red-600 p-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div class="w-full lg:w-80 h-fit bg-white p-6 rounded-xl shadow-lg border border-slate-100 sticky top-24">
        <h3 class="text-lg font-bold text-slate-800 mb-4">Order Summary</h3>

        <div class="space-y-2 mb-4 text-sm text-slate-600">
          <div class="flex justify-between">
            <span>Total Items</span>
            <span>{{ cartStore.totalItems }} pcs</span>
          </div>
          <div class="flex justify-between">
            <span>Subtotal</span>
            <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
        </div>

        <div class="border-t border-dashed border-slate-200 pt-4 mb-6">
          <div class="flex justify-between items-center">
            <span class="font-bold text-slate-900">Total</span>
            <span class="text-2xl font-bold text-blue-600">${{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
        </div>

        <a
          :href="cartStore.whatsappLink"
          target="_blank"
          class="block w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl text-center transition-colors shadow-lg shadow-green-200 flex items-center justify-center gap-2"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
            />
          </svg>
          Checkout via WhatsApp
        </a>
      </div>
    </div>
  </div>
</template>
