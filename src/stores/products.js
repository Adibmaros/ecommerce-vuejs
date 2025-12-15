import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useProductsStore = defineStore("products", () => {
  // --- STATE ---
  const products = ref([]);
  const selectedCategory = ref(null); // null artinya "All Products"

  // --- ACTIONS ---
  function setProducts(newProducts) {
    products.value = newProducts;
  }

  function setSelectedCategory(category) {
    selectedCategory.value = category;
  }

  // --- GETTERS (Computed) ---

  // 1. Ambil list kategori unik dari data produk
  const categories = computed(() => {
    // Set() otomatis menghapus duplikat
    const unique = new Set(products.value.map((p) => p.category));
    return Array.from(unique);
  });

  // 2. Filter produk berdasarkan kategori yang dipilih
  const filteredProducts = computed(() => {
    if (!selectedCategory.value) {
      return products.value; // Jika null, kembalikan semua
    }
    return products.value.filter((p) => p.category === selectedCategory.value);
  });

  return {
    products,
    selectedCategory,
    categories,
    filteredProducts,
    setProducts,
    setSelectedCategory,
  };
});
