<template>
  <div v-if="restaurant" class="restaurant-view">
    <div class="restaurant-header">
      <div class="restaurant-info">
        <div class="restaurant-top-line">
          <span class="restaurant-top-line-text"
            >{{ restaurant.googleName }}
          </span>
          <RatingChip :star-rating="5.0" :num-reviews="12"></RatingChip>
        </div>
        <div class="restaurant-bottom-line">
          {{ restaurant.address }}
        </div>
      </div>
      <div class="link">
        <a :href="restaurant.website" target="_blank">Visit Website</a>
      </div>
    </div>
    <div class="items">
      <div
        v-for="menuItem in restaurant.menu_items"
        :key="menuItem._id"
        class="item-row"
      >
        <MenuItem
          :item="menuItem"
          :name="menuItem.name"
          :description="menuItem.description"
          :starRating="
            menuItem.reviewId
              ? menuItemReviews[menuItem.reviewId]?.averageRating
              : undefined
          "
          :numReviews="
            menuItem.reviewId
              ? menuItemReviews[menuItem.reviewId]?.numberOfReviews
              : undefined
          "
        ></MenuItem>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { MenuItemReviewShared, RestuarantDetailsDto } from "clink/shared/types";
import { RouteLocationNormalizedLoaded, useRoute } from "vue-router";
import MenuItem from "../components/MenuItem.vue";
import RatingChip from "../components/RatingChip.vue";
import { useAxios } from "../axiosPlugin";

const restaurant = ref<RestuarantDetailsDto | null>(null);
const menuItemReviews = ref<Record<string, MenuItemReviewShared>>({});
const client = useAxios();

const fetchRestaurantDetails = async () => {
  const route: RouteLocationNormalizedLoaded = useRoute();
  const id = route.params.id;

  try {
    const response = await client.get(`/restaurant/${id}`);
    restaurant.value = response.data;

    if (restaurant.value) {
      for (const item of restaurant.value?.menu_items) {
        const reviewId = item.reviewId;
        if (reviewId) {
          const response = await client.get(`/review/${reviewId}`);
          menuItemReviews.value[reviewId] = response.data;
        }
      }
    }
  } catch (error) {
    console.error("Error fetching restaurant details:", error);
  }
};

onMounted(fetchRestaurantDetails);
</script>

<style scoped>
.restaurant-header {
  display: flex;
  padding: var(--gutter);
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  align-self: stretch;

  border-bottom: 1px solid var(--color-border);
}
.restaurant-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-1);
  align-self: stretch;
}

.restaurant-top-line {
  display: flex;
  align-items: center;
  align-self: stretch;
  gap: var(--space-4);
  justify-content: space-between;
}

.restaurant-top-line-text {
  color: var(--color-text);

  font: var(--text-page-title);
}

.restaurant-bottom-line {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  align-self: stretch;
  font: var(--text-caption);
  color: var(--color-text-muted);
}
.items {
  display: flex;
  padding: var(--gutter);
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-3);
  flex: 1 0 0;
  align-self: stretch;
}

.item-row {
  width: 100%;
}

.link {
  display: flex;
  height: var(--control-height);
  padding: 0px var(--space-5);
  justify-content: center;
  align-items: center;
  gap: var(--space-3);
  align-self: stretch;

  border-radius: var(--radius);
  background: var(--color-primary);
  color: white;
}
</style>
