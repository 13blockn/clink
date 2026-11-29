<script lang="ts">
import { MenuItemShared } from "clink/shared/types";
import Badge from "./Badge.vue";
import RatingChip from "./RatingChip.vue";

export default {
  props: {
    item: {
      type: Object as () => MenuItemShared,
      required: false,
    },
    name: String,
    description: String,
    flavorProfiles: {
      type: Object as () => string[],
      required: false,
    },
    restaurantName: {
      type: String,
      required: false,
    },
    starRating: {
      type: Number,
      required: false,
    },
    numReviews: {
      type: Number,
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
    return { isExpanded: false };
  },
  components: { Badge, RatingChip },
};
</script>

<template>
  <div class="surface-card is-interactive menu-item" @click="expandDescription">
    <div class="content">
      <div class="header-row">
        <div class="header-title">{{ name }}</div>
        <RatingChip
          :starRating="starRating"
          :numReviews="numReviews"
        ></RatingChip>
      </div>
      <div v-if="restaurantName" class="restaurant-name">
        {{ restaurantName }}
      </div>
      <div v-if="isExpanded" class="expanded-description">
        {{ description }}
      </div>
      <div v-else class="description">
        {{ description }}
      </div>
      <div v-if="flavorProfiles?.length" class="flavor-profile-row">
        <Badge
          v-for="badge in flavorProfiles"
          :key="badge"
          :content="badge"
        ></Badge>
      </div>
    </div>
  </div>
</template>

<style scoped>
.content {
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

.flavor-profile-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-2);
}
</style>
