<template>
  <div class="simple-page">
    <h1 class="text-page-title">Page not found</h1>
    <p class="text-caption">Sorry, this page does not exist. Please go back!</p>
  </div>
</template>

<style scoped>
.simple-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--gutter);
}
h1,
p {
  margin: 0;
}
</style>
