<template>
  <div class="restaurant-view">
    <!-- Back arrow to close the restaurant view -->
    <button @click="closeRestaurantView" class="back-arrow">← Back</button>

    <h1>Restaurant Details</h1>
    <div v-if="menuItems">
      <p>Name: {{ menuItems.restaurant }}</p>
      <!-- Display other menu item details as needed -->
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { MenuItemWithRestaurantShared } from "../../../shared/types";

export default defineComponent({
  name: "RestaurantView",
  props: {
    menuItems: {
      type: Object as () => MenuItemWithRestaurantShared,
      required: true,
    },
  },
  methods: {
    closeRestaurantView() {
      this.$emit("close");
    },
  },
});
</script>

<style scoped>
.restaurant-view {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  overflow: auto;
  max-height: 400px;
}

.back-arrow {
  background: none;
  border: none;
  color: blue;
  cursor: pointer;
  font-size: 16px;
  margin-bottom: 10px;
}

.back-arrow:hover {
  text-decoration: underline;
}
</style>
