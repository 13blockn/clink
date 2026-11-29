<template>
  <div class="search-results">
    <h2 class="results-heading">Search Results</h2>
    <div
      class="result-card"
      v-for="(menuItem, index) in menus"
      :key="menuItem.restaurantId"
    >
      <MenuItem
        @click="viewRestaurant(index)"
        v-if="menuItem.relevantMenuItems.length > 0"
        :item="menuItem.relevantMenuItems[0]"
        :restaurant-name="menuItem.restaurant"
        :name="menuItem.relevantMenuItems[0].name"
        :description="menuItem.relevantMenuItems[0].description"
        :starRating="
          menuItem.relevantMenuItems[0].reviewId
            ? menuItemReviews[menuItem.relevantMenuItems[0].reviewId]
                ?.averageRating
            : undefined
        "
        :numReviews="
          menuItem.relevantMenuItems[0].reviewId
            ? menuItemReviews[menuItem.relevantMenuItems[0].reviewId]
                ?.numberOfReviews
            : undefined
        "
        style="cursor: pointer"
        @mouseover="updateMarker(index)"
      />
      <MenuItem
        @click="viewRestaurant(index)"
        v-else
        :item="menuItem.menuItems[0]"
        :name="menuItem.restaurant"
        :restaurant-name="hits[index].formatted_address"
        description="Click this card to see full menu"
        style="cursor: pointer"
      />
    </div>
  </div>
</template>

<script lang="ts">
import {
  MenuItemReviewShared,
  MenuItemWithRestaurantShared,
} from "clink/shared/types";
import MenuItem from "./MenuItem.vue";
import { useAxios } from "../axiosPlugin";
import { onMounted, ref } from "vue";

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
  gap: var(--space-3);
  align-self: stretch;
  /* Fill the space under the search field; the list scrolls, the map stays put */
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 var(--gutter) var(--gutter);
}
.results-heading {
  margin: 0;
  font: var(--text-card-title);
  color: var(--color-text);
}
.result-card {
  width: 100%;
}
</style>
