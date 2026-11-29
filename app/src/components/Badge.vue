<template>
  <span class="chip badge">
    {{ content }}
  </span>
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
.badge {
  background-color: var(--color-primary-tint);
  color: var(--color-primary-hover);
}
</style>
