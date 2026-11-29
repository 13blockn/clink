<script lang="ts">
import { MagnifyingGlassIcon, Cross1Icon } from "@radix-icons/vue";

export default {
  data() {
    return {
      inputText: "",
    };
  },
  props: {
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
    async handleSearchBinding() {
      await this.handleSearch(this.inputText);
    },
    clearInputText() {
      this.inputText = "";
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
      v-model="inputText"
      :placeholder="placeholder"
      @keyup.enter="handleSearchBinding"
    />
    <Cross1Icon v-if="inputText" @click="clearInputText" />
  </div>
</template>

<style scoped>
.text-field-container {
  display: flex;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  height: 40px;
  padding: 0px 4px;

  /* Hacks for custom input component */
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

.search-input {
  /* Hacks for custom input component */
  border: none;
  outline: none;
  flex: auto;
  color: var(--color-text);

  font: 400 16px/24px var(--font-sans);
}
</style>
