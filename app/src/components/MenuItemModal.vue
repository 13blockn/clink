<!-- MenuItemModal.vue -->
<template>
  <div class="modal" @click="closeModal">
    <div
      class="modal-content"
      role="dialog"
      aria-modal="true"
      :aria-label="menuItem.restaurant"
      @click.stop
    >
      <div class="header-content">
        <div class="header-row">
          <div class="header-title">{{ menuItem.restaurant }}</div>
          <button
            type="button"
            class="icon-btn close"
            aria-label="Close"
            @click="closeModal"
          >
            <X :size="18" aria-hidden="true" />
          </button>
        </div>
        <RatingChip :starRating="3.8"></RatingChip>
        <FullButton
          :onClick="viewRestaurant"
          label="View Restaurant"
        ></FullButton>
      </div>
      <div class="menu-items">
        <MenuItem
          v-for="item in menuItem.menuItems"
          :key="item._id"
          :item="item"
          :name="item.name"
          :description="item.description"
        ></MenuItem>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { MenuItemWithRestaurantShared } from "clink/shared/types";
import FullButton from "./FullButton.vue";
import MenuItem from "./MenuItem.vue";
import RatingChip from "./RatingChip.vue";
import { X } from "lucide-vue-next";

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
  components: { MenuItem, FullButton, RatingChip, X },
};
</script>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--gutter);
  background-color: hsl(var(--foreground) / 0.5);
}

.modal-content {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 361px;
  max-height: 80%;
  overflow: hidden;
  border: var(--border-default);
  border-radius: var(--radius);
  background-color: var(--color-surface);
  color: var(--color-text);
  box-shadow: 0 8px 24px hsl(var(--foreground) / 0.16);
}

.header-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  border-bottom: var(--border-default);
}

.header-row {
  display: flex;
  width: 100%;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
}

.header-title {
  flex: 1;
  min-width: 0;
  color: var(--color-text);
  font: var(--text-page-title);
}

.close {
  flex-shrink: 0;
  margin: -4px -8px 0 0;
}

.menu-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  overflow-y: auto;
}
</style>
