<script lang="ts">
import { MagnifyingGlassIcon, Cross1Icon } from "@radix-icons/vue";

export default {
  props: {
    query: {
      type: String,
      required: true,
    },
    handleSearch: {
      type: Function,
      required: true,
    },
    placeholder: {
      type: String,
      required: true,
    },
  },
  methods: {
    async handleSearchBinding(value: string) {
      console.log(`Handle search binding input: ${JSON.stringify(value)}`);
      await this.handleSearch(value);
    },
    clearQuery() {
      console.log("erase query input");
    },
    updateQuery(value: string) {
      this.$emit("queryCocktail", value);
    },
  },
  components: {
    MagnifyingGlassIcon,
    Cross1Icon,
  },
};
</script>

<template>
  <div class="text-field-container">
    <MagnifyingGlassIcon />
    <input
      class="search-input"
      type="text"
      :value="query"
      :placeholder="placeholder"
      @keyup.enter="handleSearchBinding($event.target.value)"
    />
    <Cross1Icon v-if="query" @click="clearQuery" />
  </div>
</template>

<style>
.text-field-container {
  display: flex;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  height: 40px;
  padding: 0px 4px;

  /* Hacks for custom input component */
  border: 1px solid var(--Neutral-color-Neutral-Alpha-6, rgba(1, 1, 46, 0.13));
  border-radius: 6px;
}

.search-input {
  /* Hacks for custom input component */
  border: none;
  outline: none;
  flex: auto;
  color: var(--Neutral-color-Neutral-12, #1c2024);

  /* Typography/3/Regular */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px; /* 150% */
}
</style>
