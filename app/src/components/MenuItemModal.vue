<!-- MenuItemModal.vue -->
<template>
  <div class="modal" @click="closeModal">
    <RestaurantView
      :menuItems="menuItem"
      v-if="showRestaurantView"
      @close="closeModal"
    />
    <div class="modal-content" v-else @click.stop>
      <span class="close" @click="closeModal">&times;</span>
      <h2>{{ menuItem.restaurant }}</h2>
      <button @click="viewRestaurant">View Restaurant</button>
      <div v-for="item in menuItem.menuItems" :key="item.name">
        <h3>{{ item.name }}</h3>
        <p>{{ item.description }}</p>
        <p>Price: ${{ item.cost }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { MenuItemWithRestaurantShared } from "../../../shared/types";
import RestaurantView from "./RestaurantView.vue";

export default {
  props: {
    menuItem: {
      type: Object as () => MenuItemWithRestaurantShared,
      required: true,
    },
  },
  components: {
    RestaurantView,
  },
  data() {
    return {
      showRestaurantView: false,
    };
  },
  methods: {
    closeModal() {
      this.showRestaurantView = false;
    },
    viewRestaurant() {
      this.showRestaurantView = true;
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
  color: black; /* My computer/chrome's night mode messes up background color so the text becomes invisible */
}

.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  overflow: auto;
  max-height: 400px;
}

.close {
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
}
</style>
