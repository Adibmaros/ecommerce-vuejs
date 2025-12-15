<script setup>
import { useRoute } from "vue-router";

const route = useRoute();

const userId = route.params.id;
</script>

<template>
  <div class="p-6 bg-white shadow rounded-lg">
    <h2 class="text-2xl font-bold mb-4">User Profile</h2>
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Name:</label>
        <p class="mt-1 text-gray-900">John Doe</p>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Email:</label>
        <p class="mt-1 text-gray-900">john.doe@example.com</p>
      </div>
    </div>

    user ID: {{ userId }}
  </div>
</template>
