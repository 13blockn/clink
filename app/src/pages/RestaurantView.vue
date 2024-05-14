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
      <div v-for="menuItem in restaurant.menu_items" :key="menuItem._id">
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
import {
  MenuItemReviewShared,
  RestuarantDetailsDto,
} from "../../../shared/types";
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

<style>
.restaurant-header {
  display: flex;
  padding: 0px var(--Space-3, 12px) var(--Space-3, 12px) var(--Space-3, 12px);
  flex-direction: column;
  align-items: flex-start;
  gap: var(--Space-3, 12px);
  align-self: stretch;

  border-bottom: 1px solid var(--Neutral-color-Neutral-6, #dddde3);
}
.restaurant-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  align-self: stretch;
}

.restaurant-top-line {
  display: flex;
  align-items: flex-start;
  align-self: stretch;
  gap: var(--Space-4, 16px);
  justify-content: space-between;
}

.restaurant-top-line-text {
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/5/Bold */
  font-family: "SF Pro";
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: 28px; /* 140% */
  letter-spacing: -0.08px;
}

.restaurant-bottom-line {
  display: flex;
  align-items: center;
  gap: var(--Space-2, 8px);
  align-self: stretch;
}
.items {
  display: flex;
  padding: var(--Space-3, 12px);
  flex-direction: column;
  align-items: flex-start;
  gap: var(--Space-3, 12px);
  flex: 1 0 0;
  align-self: stretch;
}

.link {
  display: flex;
  height: var(--Tokens-Space-button-height-4, 48px);
  padding: 0px var(--Space-5, 24px);
  justify-content: center;
  align-items: center;
  gap: var(--Space-3, 12px);
  align-self: stretch;

  border-radius: var(--Radius-4-max, 8px);
  background: var(--Accent-color-Accent-9, #46a758);
  color: white;
}
</style>
