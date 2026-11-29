<template>
  <div class="chip rating-chip">
    <template v-if="starRating">
      <Star class="chip-star" :size="12" aria-hidden="true" />
      <span class="rating-value">{{ formattedRating }}</span>
      <span v-if="numReviews" class="num-reviews">({{ numReviews }})</span>
    </template>
    <span v-else>No reviews</span>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { Star } from "lucide-vue-next";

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
  computed: {
    formattedRating(): string {
      return this.starRating ? this.starRating.toFixed(1) : "";
    },
  },
  components: { Star },
});
</script>

<style scoped>
.rating-chip {
  background: var(--color-rating-bg);
  color: var(--color-rating-text);
}

.chip-star {
  color: var(--color-star);
  fill: var(--color-star);
}

.num-reviews {
  opacity: 0.85;
}
</style>
