<template>
  <div class="search-results">
    <h2>Search Results</h2>
    <div
      class="result-card"
      v-for="(menuItem, index) in menus"
      :key="menuItem.restaurantId"
    >
      <MenuItem
        @click="viewRestaurant(index)"
        v-if="
          menuItem.relevantMenuItems.length > 0 &&
          menuItem.relevantMenuItems[0].reviewId
        "
        :item="menuItem.relevantMenuItems[0]"
        :restaurant-name="menuItem.restaurant"
        :name="menuItem.relevantMenuItems[0].name"
        :description="menuItem.relevantMenuItems[0].description"
        :starRating="
          menuItemReviews[menuItem.relevantMenuItems[0].reviewId]?.averageRating
        "
        :numReviews="
          menuItemReviews[menuItem.relevantMenuItems[0].reviewId]
            ?.numberOfReviews
        "
        style="cursor: pointer"
        @mouseover="updateMarker(index)"
      >
      </MenuItem>
      <MenuItem
        @click="viewRestaurant(index)"
        v-else-if="menuItem.relevantMenuItems.length > 0"
        :item="menuItem.relevantMenuItems[0]"
        :restaurant-name="menuItem.restaurant"
        :name="menuItem.relevantMenuItems[0].name"
        :description="menuItem.relevantMenuItems[0].description"
        style="cursor: pointer"
        @mouseover="updateMarker(index)"
      >
      </MenuItem>
      <MenuItem
        @click="viewRestaurant(index)"
        v-else
        :item="menuItem.menuItems[0]"
        :name="menuItem.restaurant"
        :restaurant-name="hits[index].formatted_address"
        description="Click this card to see full menu"
        style="cursor: pointer"
      >
      </MenuItem>
    </div>
  </div>
</template>

<script lang="ts">
import {
  MenuItemReviewShared,
  MenuItemWithRestaurantShared,
} from "../../../shared/types";
import MenuItem from "./MenuItem.vue";
import { useAxios } from "../axiosPlugin";
import { onMounted, ref } from "vue";
import { AxiosResponse } from "axios";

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
    updateMarker(index: number) {
      // This is brittle, can't show more than one drink per restaurant in order to ensure index is correct
      this.$emit("ItemHighlighted", this.hits[index]);
    },
  },
  setup(props) {
    const client = useAxios();
    const menuItemReviews = ref<Record<string, MenuItemReviewShared>>({});

    const getReviews = async () => {
      for (const menu of props.menus) {
        // Only look for first relevant result
        const reviewId = menu.relevantMenuItems[0].reviewId;
        if (reviewId) {
          const response = await client.get(`/review/${reviewId}`);
          menuItemReviews.value[reviewId] = response.data;
        }
      }
    };

    onMounted(() => {
      getReviews();
    });
    return {
      menuItemReviews,
    };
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
</style>
