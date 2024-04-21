<template>
  <div v-if="restaurant" class="restaurant-view">
    <h1>Restaurant Details</h1>
    <p>Name: {{ restaurant.name }}</p>
    <div v-for="menuItem in restaurant.menu_items" :key="menuItem._id">
      <h2>{{ menuItem.name }}</h2>
      <p>Description: {{ menuItem.description }}</p>
      <p>Cost: {{ menuItem.cost }}</p>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import axios from "axios";
import { MenuShared } from "../../../shared/types";
import { RouteLocationNormalizedLoaded, useRoute } from "vue-router";

const restaurant = ref<MenuShared | null>(null);

const fetchRestaurantDetails = async () => {
  const route: RouteLocationNormalizedLoaded = useRoute();
  const id = route.params.id;

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_SERVICE_URL}/restaurant/${id}`,
    );
    restaurant.value = response.data;
  } catch (error) {
    console.error("Error fetching restaurant details:", error);
  }
};

onMounted(fetchRestaurantDetails);
</script>
