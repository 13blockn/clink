<script lang="ts">
import { SelectIcon } from "radix-vue";
import { cocktailOptions } from "../../../shared/cocktails";
import Checkbox from "./shadcn-vue/Checkbox.vue";
import { LiquorType } from "../../../shared/types";
import CommandExample from "./CommandExample.vue";
export default {
  // For now, hard code the data. Eventually use props to pass in filter options
  data() {
    const mainCocktailOptions = cocktailOptions.slice(0, 5);
    const additionalCocktailOptions = cocktailOptions.slice(5);

    const mainLiquorOptions = Object.values(LiquorType).slice(0, 5);
    const additionalLiquorOptions = Object.values(LiquorType).slice(5);
    return {
      filterOptions: [
        {
          filterCategory: "Drink Type",
          options: ["Cocktail", "Non-alcoholic", "Beer", "Wine"],
          showMoreOptions: false,
        },
        {
          filterCategory: "Drinks",
          options: mainCocktailOptions,
          additionalOptions: additionalCocktailOptions,
          showMoreOptions: false,
        },
        {
          filterCategory: "Spirit Base",
          options: mainLiquorOptions,
          additionalOptions: additionalLiquorOptions,
          showMoreOptions: false,
        },
      ],
    };
  },
  props: {
    onExit: {
      type: Function,
      required: true,
    },
  },
  methods: {
    loadMore(filter: any) {
      filter.showMoreOptions = !filter.showMoreOptions;
    },
  },
  components: { SelectIcon, Checkbox, CommandExample },
};
</script>

<template>
  <div class="drawer-container">
    <div class="header">
      <div class="header-text" @click="onExit(false)">Filters & Sort</div>
      <SelectIcon></SelectIcon>
      <CommandExample />
    </div>
    <div class="content">
      <div class="dropdown">
        <!-- Find dropdown component to use. Radix-vue is a mess-->
        Sort By
      </div>
      <div v-for="filter in filterOptions" class="filter-category">
        <div class="filter-category-header">{{ filter.filterCategory }}</div>
        <div
          v-for="(option, index) in filter.showMoreOptions
            ? filter.options.concat(filter.additionalOptions!)
            : filter.options"
          :key="index"
          class="filter-category-options"
        >
          <Checkbox id="terms" />
          <label
            for="terms"
            class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {{ option }}
          </label>
        </div>
        <div v-if="filter.additionalOptions">
          <div
            v-if="filter.showMoreOptions"
            class="load-more"
            @click="loadMore(filter)"
          >
            Show Less
          </div>
          <div v-else class="load-more" @click="loadMore(filter)">
            Load More
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.drawer-container {
  display: flex;
  width: 393px;
  flex-direction: column;
  align-items: flex-start;
}

.header {
  display: flex;
  padding: 24px 12px 12px 12px;
  justify-content: space-between;
  align-items: center;
  align-self: stretch;

  border-bottom: 1px solid var(--Neutral-color-Neutral-6, #dddde3);
  background: var(--Panel-solid, #fff);
}

.header-text {
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/4/Bold */
  font-family: "SF Pro";
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 26px; /* 144.444% */
  letter-spacing: -0.04px;
}

.content {
  display: flex;
  padding: 12px;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  flex: 1 0 0;
  align-self: stretch;
}

.dropdown {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
}

.filter-category {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  align-self: stretch;
}

.filter-category-header {
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/3/Bold */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px; /* 150% */
}

.filter-category-options {
  display: flex;
  height: 24px;
  padding: 0px 12px;
  align-items: center;
  gap: 8px;
  align-self: stretch;

  border-radius: 4px;
  background: var(--Panel-solid, #fff);
}

.load-more {
  display: flex;
  padding: 4px 12px;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;

  color: var(--Accent-color-Accent-Alpha-11, rgba(0, 37, 158, 0.8));

  /* Typography/3/Medium */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 510;
  line-height: 24px; /* 150% */
}
</style>
