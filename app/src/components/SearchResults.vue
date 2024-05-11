<template>
  <div class="search-results">
    <h2>Search Results</h2>
    <div
      class="result-card"
      v-for="(menuItem, index) in menus"
      :key="menuItem.restaurantId"
    >
      <MenuItem
        v-if="menuItem.relevantMenuItems.length > 0"
        :item="menuItem.relevantMenuItems[0]"
        :restaurant-name="menuItem.restaurant"
        :name="menuItem.relevantMenuItems[0].name"
        :description="menuItem.relevantMenuItems[0].description"
      >
        ></MenuItem
      >
      <MenuItem
        v-else
        :item="menuItem.menuItems[0]"
        :restaurant-name="menuItem.restaurant"
      >
      </MenuItem>
      <!-- Search result should probably be visually different when the search returns a restaurant-->
      <button @click="viewRestaurant(index)">View Restaurant</button>
    </div>
  </div>
</template>

<script lang="ts">
import { MenuItemWithRestaurantShared } from "../../../shared/types";
import MenuItem from "./MenuItem.vue";

export default {
  props: {
    hits: {
      type: Array as () => google.maps.places.PlaceResult[],
      required: true,
    },
    menus: {
      type: Array as () => MenuItemWithRestaurantShared[],
      required: true,
    },
  },
  methods: {
    viewRestaurant(index: number) {
      this.$router.push({
        name: "RestaurantView",
        params: { id: this.menus[index].restaurantId },
      });
    },
  },
  components: { MenuItem },
};
</script>

<style scoped>
.search-results {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  align-self: stretch;
  max-height: 300px; /* I'm not sure how to prevent this from taking the full screen height and hiding the map so I force it to be small */
  overflow-y: auto;
}
.result-card {
  margin-bottom: 10px;
}
.name {
  font-size: large;
}

/* Add your other styles here */
</style>
