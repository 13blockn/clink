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

<style>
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

  /* Typography/1/Medium */
  font-family: "SF Pro";
  font-size: 12px;
  font-style: normal;
  font-weight: 510;
  line-height: 16px; /* 133.333% */
  letter-spacing: 0.04px;
}
</style>
