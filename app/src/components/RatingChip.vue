<template>
  <div class="rating-chip">
    <div style="display: flex; gap: 2px" v-if="starRating">
      <div class="rating-value">{{ starRating }}</div>
      <div class="num-reviews">({{ numReviews }})</div>
    </div>
    <div v-else>No reviews</div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "RatingChip",
  props: {
    starRating: {
      type: Number,
      required: false,
    },
    numReviews: {
      type: Number,
      default: undefined,
    },
  },
});
</script>

<style scoped>
.rating-chip {
  display: flex;
  padding: 2px var(--Space-2, 8px);
  align-items: center;
  gap: var(--Space-1, 4px);
  border-radius: var(--Radius-4-max, 8px);
  background: var(--color-rating-bg);
  color: var(--color-rating-text);
}
</style>
