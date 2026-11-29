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
    <MagnifyingGlassIcon class="field-icon" aria-hidden="true" />
    <input
      class="search-input"
      type="text"
      v-model="inputText"
      :placeholder="placeholder"
      :aria-label="placeholder"
      @keyup.enter="handleSearchBinding"
    />
    <button
      v-if="inputText"
      type="button"
      class="icon-btn clear-btn"
      aria-label="Clear search"
      @click="clearInputText"
    >
      <Cross1Icon aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.text-field-container {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  align-self: stretch;
  height: var(--control-height);
  padding: 0 var(--space-1) 0 var(--space-3);
  border: var(--border-default);
  border-radius: var(--radius);
  background: var(--color-surface);
  transition: border-color 0.15s ease;
}

.text-field-container:focus-within {
  border-color: var(--color-primary);
  outline: 1px solid var(--color-primary);
}

.field-icon {
  flex-shrink: 0;
  color: var(--color-text-muted);
}

.search-input {
  flex: auto;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--color-text);
  font: 400 16px/24px var(--font-sans);
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.clear-btn {
  flex-shrink: 0;
}
</style>
