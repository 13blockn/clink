<script lang="ts">
export default {
  props: {
    onClick: {
      type: Function,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    icon: {
      type: Function, // This probably shouldn't be a function, but the icon is FunctionComponent type
      required: false,
    },
  },
};
</script>

<template>
  <button class="button" @click="onClick()">
    <span v-if="icon"><component class="icon" :is="icon" /></span>
    {{ label }}
  </button>
</template>

<style scoped>
.button {
  display: flex;
  height: var(--control-height);
  padding: 0px var(--space-5);
  justify-content: center;
  align-items: center;
  gap: var(--space-3);
  align-self: stretch;

  border-radius: var(--radius);
  background: var(--color-primary);
  color: white;
}

.icon {
  width: 24px;
  height: 24px;
}
</style>
