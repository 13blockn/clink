<script lang="ts">
import { Star } from "lucide-vue-next";

export default {
  props: {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false,
    },
    rating: {
      type: Number,
      required: false,
    },
    content: {
      type: String,
      required: true,
    },
    footer: {
      type: String,
      required: false,
    },
  },
  methods: {
    expandDescription() {
      // Flip the switch
      this.isExpanded = !this.isExpanded;
    },
  },
  data() {
    return { isExpanded: false, maxStars: 5 };
  },
  components: { Star },
};
</script>

<template>
  <div class="surface-card is-interactive" @click="expandDescription">
    <div class="header-row">
      <div class="header-title">{{ title }}</div>
      <div
        v-if="rating"
        class="ratings-container"
        role="img"
        :aria-label="`Rated ${rating} out of ${maxStars}`"
      >
        <Star
          v-for="index in maxStars"
          :key="index"
          class="star"
          :class="{ 'star--filled': index <= rating }"
          :size="16"
          :stroke-width="1.5"
          aria-hidden="true"
        />
      </div>
    </div>
    <div v-if="description" class="restaurant-name">{{ description }}</div>
    <div :class="isExpanded ? 'expanded-description' : 'description'">
      {{ content }}
    </div>
    <div v-if="footer" class="footer">
      {{ footer }}
    </div>
  </div>
</template>

<style scoped>
.surface-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.header-row {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.header-title {
  flex: 1;
  min-width: 0;
  color: var(--color-text);
  font: var(--text-card-title);
}

.ratings-container {
  display: flex;
  flex-shrink: 0;
  gap: 2px;
}

.star {
  color: var(--color-star-empty);
  fill: transparent;
}

.star--filled {
  color: var(--color-star);
  fill: var(--color-star);
}

.restaurant-name {
  color: var(--color-text-muted);
  font: var(--text-caption);
}

.description,
.expanded-description {
  margin-top: var(--space-1);
  color: var(--color-text);
  font: var(--text-body);
  text-align: left;
}

.description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
}

.footer {
  margin-top: var(--space-2);
  font: var(--text-caption);
  color: var(--color-text-muted);
}
</style>
