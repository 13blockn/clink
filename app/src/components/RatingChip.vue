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
  padding: 2px var(--space-2);
  align-items: center;
  gap: var(--space-1);
  border-radius: var(--radius);
  background: var(--color-rating-bg);
  color: var(--color-rating-text);
}
</style>
