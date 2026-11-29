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
@import "@radix-ui/colors/lime.css";

.badge-container {
  display: flex;
  align-items: flex-start;
  background-color: var(--lime-a3);
}

.badge {
  display: flex;
  padding: 2px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;

  color: var(--lime-a11, rgba(55, 73, 0, 0.83));

  font: 500 12px/16px var(--font-sans);
}
</style>
