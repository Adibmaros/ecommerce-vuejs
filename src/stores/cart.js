import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";

export const useCartStore = defineStore("cart", () => {
  // --- STATE ---
  // Ambil data dari LocalStorage jika ada, jika tidak array kosong
  const items = ref(JSON.parse(localStorage.getItem("cartItems")) || []);

  // --- ACTIONS ---

  // 1. Tambah ke keranjang
  function addToCart(product) {
    const existingItem = items.value.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      // Masukkan produk baru dengan quantity 1
      items.value.push({ ...product, quantity: 1 });
    }
  }

  // 2. Kurangi quantity
  function decreaseQuantity(productId) {
    const existingItem = items.value.find((item) => item.id === productId);
    if (existingItem) {
      existingItem.quantity--;
      // Jika jadi 0, hapus dari cart
      if (existingItem.quantity === 0) {
        removeFromCart(productId);
      }
    }
  }

  // 3. Hapus item
  function removeFromCart(productId) {
    items.value = items.value.filter((item) => item.id !== productId);
  }

  // 4. Reset Cart (setelah checkout)
  function clearCart() {
    items.value = [];
  }

  // --- GETTERS ---

  // Hitung Total Item (untuk badge di navbar)
  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  // Hitung Total Harga
  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => total + item.price * item.quantity, 0);
  });

  // GENERATOR LINK WHATSAPP
  const whatsappLink = computed(() => {
    const phoneNumber = "6281368859388"; // Format internasional (0 diganti 62)

    let message = "Halo Admin FakeStore, saya ingin memesan:\n\n";

    items.value.forEach((item, index) => {
      message += `${index + 1}. ${item.title}\n`;
      message += `   Qty: ${item.quantity} x $${item.price} = $${(item.quantity * item.price).toFixed(2)}\n`;
    });

    message += `\n*TOTAL BAYAR: $${totalPrice.value.toFixed(2)}*`;
    message += `\n\nMohon diproses, Terima kasih.`;

    // Encode agar bisa jadi URL
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  });

  // --- PERSISTENCE (Simpan otomatis ke LocalStorage) ---
  watch(
    items,
    (state) => {
      localStorage.setItem("cartItems", JSON.stringify(state));
    },
    { deep: true }
  );

  return {
    items,
    totalItems,
    totalPrice,
    whatsappLink,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  };
});
