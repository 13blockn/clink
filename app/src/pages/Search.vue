<script setup lang="ts">
import { onMounted, ref, shallowRef } from "vue";
import { Loader } from "@googlemaps/js-api-loader";
import axios from "axios";
import MenuItemModal from "../components/MenuItemModal.vue";
import { MenuItemWithRestaurantShared } from "../../../shared/types";
import SearchResults from "../components/SearchResults.vue";
import RestaurantMapService from "../utils/search";

const restaurant_menu = ref([]);
const map = shallowRef<google.maps.Map | null>(null);
const query = ref("");
const queryDrink = ref("");
const selectedMenuItem = ref<MenuItemWithRestaurantShared | null>(null);
const searchResults = ref<google.maps.places.PlaceResult[]>([]);
const searchResultMenuIds = ref<String[]>([]);

const loader = new Loader({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
  version: "weekly",
  libraries: ["places", "maps", "marker"], // This can't dynamically change, import all necessary libraries once at runtime
});

const restaurantMapService = new RestaurantMapService(
  loader,
  map,
  restaurant_menu,
  query,
  queryDrink,
  searchResults,
  searchResultMenuIds,
  selectedMenuItem,
);

onMounted(async () => {
  try {
    const mapOptions = {
      center: { lat: 41.92717361450195, lng: -87.6483383178711 },
      zoom: 14,
      mapId: "68a6932c070b07d5",
    };

    // TODO: The second import load causes an unecessary load
    // "Google Maps already loaded outside @googlemaps/js-api-loader.This may result in undesirable behavior as options and script parameters may not match.""
    const { Map } = (await loader.importLibrary(
      "maps",
    )) as google.maps.MapsLibrary;

    // Once both libraries are loaded, create the map
    map.value = new Map(document.getElementById("map"), mapOptions);
  } catch (error) {
    console.error("Error:", error);
  }
});

const handleSearch = async () => {
  await restaurantMapService.search();
};

const handleSearchDrinks = async () => {
  await restaurantMapService.searchDrinks();
};
</script>

<template>
  <div class="search-container">
    <h1>Your Favorite Drink Awaits</h1>
    <div class="search-input">
      <input type="text" v-model="query" placeholder="Enter restaurant name" />
      <button @click="handleSearch">Search Restaurants</button>
    </div>
    <div class="search-cocktail-input">
      <input
        type="text"
        v-model="queryDrink"
        placeholder="Enter a liquor (i.e. Gin, Vodka, Beer)"
      />
      <button @click="handleSearchDrinks">Search By Drink</button>
    </div>
    <div class="map-container">
      <div id="map"></div>
    </div>
    <menu-item-modal
      v-if="selectedMenuItem"
      :menu-item="selectedMenuItem"
      @close="selectedMenuItem = null"
    />
    <SearchResults
      v-if="searchResults.length > 0 && searchResultMenuIds.length > 0"
      :hits="searchResults"
      :menu-ids="searchResultMenuIds"
    />
  </div>
</template>

<style scoped>
.search-container {
  width: 100%;
  padding: 20px; /* Add padding for spacing */
}

.map-container {
  position: relative; /* Ensure relative positioning for absolutely positioned children */
  width: 100%;
  height: 400px; /* Set the fixed height of the map container */
}

#map {
  position: absolute; /* Position the map absolutely within the container */
  top: 0;
  left: 0;
  width: 100%; /* Set the map to fill the entire width of the container */
  height: 100%; /* Set the map to fill the entire height of the container */
}
</style>
