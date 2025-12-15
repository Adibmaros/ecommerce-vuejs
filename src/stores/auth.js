import { defineStore } from "pinia";
import { ref, computed } from "vue"; // <--- 1. Tambah import computed

export const useAuthStore = defineStore("auth", () => {
  // 1. State
  const token = ref(localStorage.getItem("token") || "");

  // 2. Action: Login
  const setToken = (newToken) => {
    token.value = newToken;
    localStorage.setItem("token", newToken);
  };

  // 3. Action: Logout
  const logout = () => {
    token.value = "";
    localStorage.removeItem("token");
  };

  // 4. Getter: GANTI INI MENJADI COMPUTED
  const isLoggedIn = computed(() => !!token.value); // <--- 2. Bungkus dengan computed

  return { token, setToken, logout, isLoggedIn };
});
