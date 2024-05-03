<script lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ref } from "vue";
const isExpanded = ref(false);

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
    return { isExpanded: false };
  },
  components: {
    Card,
    CardTitle,
    CardHeader,
    CardDescription,
    CardContent,
    CardFooter,
  },
};
</script>

<template>
  <Card class="item-container">
    <CardHeader class="header-row">
      <CardTitle class="header-title">{{ title }}</CardTitle>
      <CardDescription class="restaurant-name" v-if="description">{{
        description
      }}</CardDescription>
    </CardHeader>
    <CardContent
      :class="{ description: !isExpanded, 'expanded-description': isExpanded }"
      @click="expandDescription"
    >
      {{ content }}
    </CardContent>
    <CardFooter v-if="footer">
      {{ footer }}
    </CardFooter>
  </Card>
</template>

<style>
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
  flex-direction: column;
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
</style>
