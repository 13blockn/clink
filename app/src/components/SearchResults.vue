<template>
  <div class="search-results">
    <h2>Search Results</h2>
    <ul>
      <li class="result-card" v-for="(hit, index) in hits" :key="hit.place_id">
        <div class="name">{{ hit.name }}</div>
        <div>{{ hit.formatted_address }}</div>
        <button @click="viewRestaurant(index)">View Restaurant</button>
        <!-- You can display other details as needed -->
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
export default {
  props: {
    hits: {
      type: Array as () => google.maps.places.PlaceResult[],
      required: true,
    },
    menuIds: {
      type: Array as () => String[],
      required: true,
    },
  },
  methods: {
    viewRestaurant(index: number) {
      this.$router.push({
        name: "RestaurantView",
        params: { id: this.menuIds[index] },
      });
    },
  },
};
</script>

<style scoped>
.search-results {
  bottom: 0;
  background-color: #fff; /* Optional: Set background color */
  padding: 20px; /* Optional: Add padding for spacing */
  box-shadow: 0px -4px 10px rgba(0, 0, 0, 0.1); /* Optional: Add box shadow for visual effect */
}

.result-card {
  margin-bottom: 10px;
}
.name {
  font-size: large;
}

/* Add your other styles here */
</style>
