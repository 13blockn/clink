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
  height: var(--Tokens-Space-button-height-4, 48px);
  padding: 0px var(--Space-5, 24px);
  justify-content: center;
  align-items: center;
  gap: var(--Space-3, 12px);
  align-self: stretch;

  border-radius: var(--Radius-4-max, 8px);
  background: var(--Accent-color-Accent-9, #46a758);
  color: white;
}

.icon {
  width: 24px;
  height: 24px;
}
</style>
