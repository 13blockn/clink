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
  },
};
</script>

<template>
  <button class="button" @click="onClick()">{{ label }}</button>
</template>

<style>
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
</style>
