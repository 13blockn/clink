<!-- MenuItemModal.vue -->
<template>
  <div class="modal" @click="closeModal">
    <div class="modal-content" @click.stop>
      <span class="close" @click="closeModal">&times;</span>
      <h2>{{ menuItem.restaurant }}</h2>
      <div v-for="item in menuItem.menuItems" :key="item.name">
        <h3>{{ item.name }}</h3>
        <p>Description: {{ item.description }}</p>
        <p>Cost: {{ item.cost }}</p>
      </div>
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
/* Styles for the modal */
.modal {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
}

.close {
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
}
</style>
