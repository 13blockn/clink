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
      <CardTitle class="header-title">
        {{ title }}
        <div class="ratings-container">
          <div v-for="index in rating" :key="index">
            <img src="../assets/radix-icons/star.svg" />
          </div>
        </div>
      </CardTitle>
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

<style scoped>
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
  justify-content: space-between;
  align-self: stretch;
  font: var(--text-card-title);
}

.ratings-container {
  display: flex;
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
</style>
