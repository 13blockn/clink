<script lang="ts">
import { MenuItemShared } from "../../../shared/types";
import Badge from "./Badge.vue";
import { ref } from "vue";

// TODO: Make as data rather than ref once on WiFi
const isExpanded = ref(false);

export default {
  props: {
    item: {
      type: Object as () => MenuItemShared,
      required: true,
    },
    flavorProfiles: {
      type: Object as () => string[],
      required: false,
    },
    restaurantName: {
      type: Object as () => string,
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
  components: { Badge },
};
</script>

<template>
  <div class="item-container" @click="expandDescription">
    <div class="content">
      <div class="header-row">
        <div class="header-title">{{ item.name }}</div>
        <div class="rating-chip">3.8</div>
      </div>
      <div class="restaurant-name">
        {{ restaurantName }}
      </div>
      <div v-if="isExpanded" class="expanded-description">
        {{ item.description }}
      </div>
      <div v-else class="description">
        {{ item.description }}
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

<style>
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
  /* Typography/4/Medium */
  font-family: "SF Pro";
  font-size: 18px;
  font-style: normal;
  font-weight: 510;
  line-height: 26px; /* 144.444% */
  letter-spacing: -0.04px;
}

.rating-chip {
  display: flex;
  padding: 2px var(--Space-2, 8px);
  align-items: center;
  gap: var(--Space-1, 4px);
  border-radius: var(--Radius-4-max, 8px);
  border: 1px solid var(--amber-10);
  background: var(--amber-4);
}

.restaurant-name {
  display: flex;
  align-self: stretch;
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/2/Regular */
  font-family: "SF Pro";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 142.857% */
}

.description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  /*align-self: stretch;*/

  overflow: hidden;
  color: var(--Tokens-Colors-text, #1c2024);
  text-overflow: ellipsis;

  /* Typography/3/Light */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 274;
  line-height: 24px; /* 150% */
}
.expanded-description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  /*align-self: stretch;*/

  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/3/Light */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 274;
  line-height: 24px; /* 150% */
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
