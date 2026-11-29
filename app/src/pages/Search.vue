<script setup lang="ts">
import { onMounted, ref, shallowRef } from "vue";
import { Loader } from "@googlemaps/js-api-loader";
import MenuItemModal from "../components/MenuItemModal.vue";
import { MenuItemWithRestaurantShared } from "clink/shared/types";
import SearchResults from "../components/SearchResults.vue";
import RestaurantMapService from "../utils/search";
import TextField from "../components/TextField.vue";
import FilterSortDrawer from "../components/FilterSortDrawer.vue";
import ClinkDialog from "../components/ClinkDialog.vue";
import { useToast } from "@/components/ui/toast";
import { useAuth0 } from "@auth0/auth0-vue";
import { pinColors } from "../utils/theme";

const map = shallowRef<google.maps.Map | null>(null); // Map isn't rerendering when I move away from the page.
const selectedMenuItem = ref<MenuItemWithRestaurantShared | null>(null);
const searchResults = ref<google.maps.places.PlaceResult[]>([]);
const searchResultMenus = ref<MenuItemWithRestaurantShared[]>([]);
const mapHeight = ref("520px");
const showSortView = ref(false);
const userLocation = ref<GeolocationCoordinates | null>(null);
const hasEmptyResults = ref(false);

const loader = new Loader({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
  version: "weekly",
  libraries: ["places", "maps", "marker"], // This can't dynamically change, import all necessary libraries once at runtime
});

const restaurantMapService = new RestaurantMapService(
  loader,
  map,
  searchResults,
  searchResultMenus,
  selectedMenuItem,
  hasEmptyResults,
);

const { toast } = useToast();
const { isAuthenticated } = useAuth0();

defineProps({
  id: String,
});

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

    const { Map } = await loader.importLibrary("maps"); // as google.maps.MapsLibrary;
    // This is loaded twice now which isn't recommended. Other usage in search.ts
    const { AdvancedMarkerElement, PinElement } =
      await loader.importLibrary("marker"); // as google.maps.MarkerLibrary;

    // Once both libraries are loaded, create the map
    map.value = new Map(document.getElementById("map"), mapOptions);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        userLocation.value = position.coords;
        const gCoords = new google.maps.LatLng(
          userLocation.value.latitude,
          userLocation.value.longitude,
        );

        const pinElement = new PinElement(pinColors());

        map.value?.setCenter(gCoords);
        new AdvancedMarkerElement({
          position: gCoords,
          map: map.value,
          title: "My Location",
          content: pinElement.element,
        });
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  } catch (error) {
    console.error("Error:", error);
  }
});

const handleSearchCocktails = async (query: string) => {
  await restaurantMapService.searchCocktails(query);
  mapHeight.value = "319px";
};

const setSortView = (isEnabled: boolean) => {
  toast({ title: `Filtering is not implemented yet, sorry! ${isEnabled}` });
  // showSortView.value = isEnabled;
};

const updateMarker = (placeResult: google.maps.places.PlaceResult) => {
  if (placeResult.geometry?.location) {
    map.value?.setCenter(placeResult.geometry?.location);
  }
};
</script>

<template>
  <FilterSortDrawer :onExit="setSortView" v-if="showSortView" />
  <div v-else class="search-container">
    <div class="map-container" :style="{ height: mapHeight }">
      <div id="map"></div>
    </div>
    <div class="search-input-container">
      <TextField
        :handleSearch="handleSearchCocktails"
        placeholder="Search Clink"
      ></TextField>
      <ClinkDialog
        v-if="isAuthenticated"
        label="Post New Review"
        :profileId="id"
      ></ClinkDialog>
      <!-- <FullButton
        v-else
        :onClick="() => setSortView(true)"
        :icon="DropdownMenuIcon"
        label="Filter & Sort"
      ></FullButton> -->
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
      @ItemHighlighted="updateMarker($event)"
    />
    <div v-else-if="hasEmptyResults" class="empty-state">
      Your search did not return any results. We probably don't have access to
      that restaurant, please reach out to 13blockn@gmail.com with your issue.
      If you tried entering a cocktail or liquor, make sure you spelled it
      correctly.
    </div>
  </div>
</template>

<style scoped>
.search-container {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
}

.search-input-container {
  display: flex;
  flex-shrink: 0;
  padding: var(--gutter);
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-3);
}

.empty-state {
  padding: 0 var(--gutter) var(--gutter);
  font: var(--text-body);
  color: var(--color-text-muted);
}
.search-input {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  align-self: stretch;
}

.map-container {
  position: relative; /* Ensure relative positioning for absolutely positioned children */
  flex-shrink: 0;
  width: 100%;
  background: var(--color-muted);
  border-bottom: 1px solid var(--color-border);
}

#map {
  position: absolute; /* Position the map absolutely within the container */
  top: 0;
  left: 0;
  width: 100%; /* Set the map to fill the entire width of the container */
  height: 100%; /* Set the map to fill the entire height of the container */
}
</style>
