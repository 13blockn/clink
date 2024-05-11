<template>
  <div class="rating-chip">
    <div class="rating-value">{{ starRating }}</div>
    <div v-if="numReviews !== undefined" class="num-reviews">
      ({{ numReviews }})
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "RatingChip",
  props: {
    starRating: {
      type: Number,
      required: true,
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
  border: 1px solid var(--amber-10);
  background: var(--amber-4);
}
</style>
