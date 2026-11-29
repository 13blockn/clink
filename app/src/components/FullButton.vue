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
  <button type="button" class="btn btn-primary btn-block" @click="onClick()">
    <span v-if="icon"><component class="icon" :is="icon" /></span>
    {{ label }}
  </button>
</template>

<style scoped>
.icon {
  width: 20px;
  height: 20px;
}
</style>
