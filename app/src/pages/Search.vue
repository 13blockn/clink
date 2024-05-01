<script setup lang="ts">
import { onMounted, ref, shallowRef } from "vue";
import { Loader } from "@googlemaps/js-api-loader";
import MenuItemModal from "../components/MenuItemModal.vue";
import { MenuItemWithRestaurantShared } from "../../../shared/types";
import SearchResults from "../components/SearchResults.vue";
import RestaurantMapService from "../utils/search";
import FullButton from "../components/FullButton.vue";
import TextField from "../components/TextField.vue";
import { DropdownMenuIcon } from "@radix-icons/vue";
import FilterSortDrawer from "../components/FilterSortDrawer.vue";

const restaurant_menu = ref([]);
const map = shallowRef<google.maps.Map | null>(null); // Map isn't rerendering when I move away from the page.
const query = ref("");
const queryDrink = ref("");
const selectedMenuItem = ref<MenuItemWithRestaurantShared | null>(null);
const searchResults = ref<google.maps.places.PlaceResult[]>([]);
const searchResultMenus = ref<MenuItemWithRestaurantShared[]>([]);
const mapHeight = ref("520px");
const showSortView = ref(false);

const loader = new Loader({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
  version: "weekly",
  libraries: ["places", "maps", "marker"], // This can't dynamically change, import all necessary libraries once at runtime
});

const restaurantMapService = new RestaurantMapService(
  loader,
  map,
  restaurant_menu,
  searchResults,
  searchResultMenus,
  selectedMenuItem,
);

onMounted(async () => {
  try {
    const mapOptions = {
      center: { lat: 41.92717361450195, lng: -87.6483383178711 },
      zoom: 14,
      mapId: "68a6932c070b07d5",
      fullscreenControl: false,
      mapTypeControl: false,
      streetViewControl: false,
      zoomControl: false,
    };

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
  await restaurantMapService.search(query);
};

const handleSearchDrinks = async () => {
  await restaurantMapService.searchDrinks(queryDrink);
};

const handleSearchCocktails = async (query: string) => {
  await restaurantMapService.searchCocktails(query);
  mapHeight.value = "319px";
};

const doNothing = () => {
  console.log("Post new review clicked");
};

const setSortView = (isEnabled: boolean) => {
  showSortView.value = isEnabled;
};
</script>

<template>
  <FilterSortDrawer :onExit="setSortView" v-if="showSortView" />
  <div v-else class="search-container">
    <div class="map-container" :style="{ height: mapHeight }">
      <div id="map"></div>
    </div>
    <div class="search-restaurant">
      <input type="text" v-model="query" placeholder="Enter restaurant name" />
      <button @click="handleSearch">Search Restaurants</button>
    </div>
    <div class="search-liquor-input">
      <input
        class="search-input"
        type="text"
        v-model="queryDrink"
        placeholder="Gin, Vodka, Beer, etc."
        @keyup.enter="handleSearchDrinks"
      />
    </div>
    <div class="search-input-container">
      <TextField
        :handleSearch="handleSearchCocktails"
        placeholder="Search Clink"
      ></TextField>
      <FullButton
        v-if="searchResults.length === 0"
        :onClick="doNothing"
        label="Post New Review"
      ></FullButton>
      <FullButton
        v-else
        :onClick="() => setSortView(true)"
        :icon="DropdownMenuIcon"
        label="Filter & Sort"
      ></FullButton>
    </div>
    <menu-item-modal
      v-if="selectedMenuItem"
      :menu-item="selectedMenuItem"
      @close="selectedMenuItem = null"
    />
    <SearchResults
      v-if="searchResults.length > 0 && searchResultMenus.length > 0"
      :hits="searchResults"
      :menus="searchResultMenus"
    />
  </div>
</template>

<style scoped>
.search-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 393px;
}

.search-restaurant {
  visibility: hidden;
  height: 0px;
}

.search-input-container {
  display: flex;
  padding: var(--Space-5, 24px) var(--Space-4, 16px);
  flex-direction: column;
  align-items: center;
  gap: var(--Space-4, 16px);
  align-self: stretch;
}
.search-input {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--Space-2, 8px);
  align-self: stretch;
}

.search-liquor-input {
  visibility: hidden;
  height: 0px;
}

.map-container {
  position: relative; /* Ensure relative positioning for absolutely positioned children */
  width: 100%;
  border-bottom: 1px solid var(--Neutral-color-Neutral-8, #b9bbc6);
}

#map {
  position: absolute; /* Position the map absolutely within the container */
  top: 0;
  left: 0;
  width: 100%; /* Set the map to fill the entire width of the container */
  height: 100%; /* Set the map to fill the entire height of the container */
}
</style>
