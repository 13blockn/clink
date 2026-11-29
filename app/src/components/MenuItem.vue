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
  <div class="item-container" @click="expandDescription">
    <div class="content">
      <div class="header-row">
        <div class="header-title">{{ name }}</div>
        <RatingChip
          :starRating="starRating"
          :numReviews="numReviews"
        ></RatingChip>
      </div>
      <div class="restaurant-name">
        {{ restaurantName }}
      </div>
      <div v-if="isExpanded" class="expanded-description">
        {{ description }}
      </div>
      <div v-else class="description">
        {{ description }}
      </div>
      <div class="flavor-profile-row">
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
@import "@radix-ui/colors/grass.css";
@import "@radix-ui/colors/gray.css";
@import "@radix-ui/colors/amber.css";

.item-container {
  width: 369px; /* Fill - This probably shouldn't be specified */
  padding: 12px;
  gap: 0px;
  border-radius: 8px;
  border: 1px solid var(--gray-a6, #01012e22);
  background: var(--Panel-default, #ffffffcc);
}

.item-container:hover {
  background-color: var(--gray-a2);
}

.content {
  gap: 8px;
}

.header-row {
  display: flex;
  width: 100%;
  align-items: flex-start;
  gap: 16px;
}

.header-title {
  color: var(--Tokens-Colors-text, #1c2024);
  display: flex;
  flex: auto;
  font: var(--text-card-title);
}

.restaurant-name {
  display: flex;
  align-self: stretch;
  color: var(--Tokens-Colors-text, #1c2024);

  font: var(--text-caption);
}

.description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  /*align-self: stretch;*/

  overflow: hidden;
  color: var(--Tokens-Colors-text, #1c2024);
  text-overflow: ellipsis;

  font: var(--text-body);
}
.expanded-description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  /*align-self: stretch;*/

  color: var(--Tokens-Colors-text, #1c2024);

  font: var(--text-body);
}

.flavor-profile-row {
  display: flex;
  align-items: center;
  align-content: center;
  gap: 8px;
  align-self: stretch;
  flex-wrap: wrap;
}
</style>
