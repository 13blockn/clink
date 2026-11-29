<template>
  <div class="badge-container">
    <div class="badge">
      {{ content }}
    </div>
  </div>
</template>

<script lang="ts">
// TODO: Input prop of color and specify via CSS
export default {
  props: {
    content: {
      type: Object as () => string,
      required: true,
    },
  },
};
</script>

<style scoped>
.badge-container {
  display: flex;
  align-items: flex-start;
  background-color: var(--color-primary-tint);
}

.badge {
  display: flex;
  padding: 2px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;

  color: var(--color-primary-hover);

  font: 500 12px/16px var(--font-sans);
}
</style>
