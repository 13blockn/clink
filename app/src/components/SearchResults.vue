<template>
  <div class="search-results">
    <h2>Search Results</h2>
    <ul>
      <li class="result-card" v-for="(hit, index) in hits" :key="hit.place_id">
        <MenuItem :item="hit" :restaurant-name="hit.name"></MenuItem>
        <button @click="viewRestaurant(index)">View Restaurant</button>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import MenuItem from "./MenuItem.vue";

// TODO: Hits should be augmented with DB data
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
  components: { MenuItem },
};
</script>

<style scoped>
.search-results {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  align-self: stretch;
}

.result-card {
  margin-bottom: 10px;
}
.name {
  font-size: large;
}

/* Add your other styles here */
</style>
