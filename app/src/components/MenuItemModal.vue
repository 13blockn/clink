<!-- MenuItemModal.vue -->
<template>
  <div class="modal" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="close-header">
        <span class="close" @click="closeModal">&times;</span>
      </div>
      <div class="header-content">
        <div class="header-row">
          <div class="header-title">{{ menuItem.restaurant }}</div>
          <RatingChip :starRating="3.8"></RatingChip>
        </div>
        <FullButton
          :onClick="viewRestaurant"
          label="View Restaurant"
        ></FullButton>
      </div>
      <div class="menu-items">
        <div v-for="item in menuItem.menuItems" :key="item._id">
          <MenuItem
            :item="item"
            :name="item.name"
            :description="item.description"
          ></MenuItem>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { MenuItemWithRestaurantShared } from "clink/shared/types";
import FullButton from "./FullButton.vue";
import MenuItem from "./MenuItem.vue";
import RatingChip from "./RatingChip.vue";

export default {
  props: {
    menuItem: {
      type: Object as () => MenuItemWithRestaurantShared,
      required: true,
    },
  },
  methods: {
    closeModal() {
      this.$emit("close");
    },
    viewRestaurant() {
      this.$router.push({
        name: "RestaurantView",
        params: { id: this.menuItem.restaurantId },
      });
    },
  },
  components: { MenuItem, FullButton, RatingChip },
};
</script>

<style scoped>
.modal {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: hsl(var(--foreground) / 0.5);
  color: black; /* My computer/chrome's night mode messes up background color so the text becomes invisible */
}
.modal-content {
  background-color: white;
  border-radius: 8px;
  overflow: auto;
  max-height: 400px;
  flex-direction: column;
  display: flex;
  align-items: flex-start;
  padding: 12px;
}

.close-header {
  display: flex;
  padding: var(--Space-5, 24px) var(--Space-3, 12px) var(--Space-3, 12px)
    var(--Space-3, 12px);
  justify-content: flex-end;
  align-items: center;
  align-self: stretch;
}
.close {
  top: 10px;
  right: 10px;
  cursor: pointer;
}
.header-content {
  display: flex;
  padding: 0px var(--Space-3, 12px) var(--Space-3, 12px) var(--Space-3, 12px);
  flex-direction: column;
  align-items: flex-start;
  gap: var(--Space-3, 12px);
  align-self: stretch;
  border-bottom: 1px solid var(--color-border);
}

.header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  align-self: stretch;
}

.header-row {
  display: flex;
  width: 100%;
  align-items: flex-start;
  gap: 16px;
}

.header-title {
  color: var(--color-text);
  display: flex;
  flex: auto;

  font: var(--text-page-title);
}


.menu-items {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  align-self: stretch;
}
</style>
