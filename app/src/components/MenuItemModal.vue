<!-- MenuItemModal.vue -->
<template>
  <div class="modal">
    <div class="modal-content">
      <span class="close" @click="closeModal">&times;</span>
      <h2>{{ menuItem.restaurant }}</h2>
      <h3>{{ menuItem.menuItem.name }}</h3>
      <p>Description: {{ menuItem.menuItem.description }}</p>
      <p>Cost: {{ menuItem.menuItem.cost }}</p>
    </div>
  </div>
</template>

<script lang="ts">
import { MenuItemWithRestaurantShared } from "../../../shared/types";

export default {
  props: {
    menuItem: {
      type: Object as () => MenuItemWithRestaurantShared,
      required: true,
    },
  },
  methods: {
    closeModal() {
      // Emit an event to close the modal
      this.$emit("close");
    },
  },
};
</script>

<style scoped>
/* Modal styles */
</style>
