<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Loader } from "@googlemaps/js-api-loader";
import axios from "axios";

const restaurant = ref("");
const map = ref<google.maps.Map | null>(null);
const query = ref("");

const loader = new Loader({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
  version: "weekly",
  libraries: ["places", "maps", "marker"], // This can't dynamically change, import all necessary libraries once at runtime
});

onMounted(async () => {
  try {
    const mapOptions = {
      center: { lat: 41.92717361450195, lng: -87.6483383178711 },
      zoom: 14,
      mapId: "DEMO_MAP_ID",
    };

    // TODO: The second import load causes an unecessary load
    // "Google Maps already loaded outside @googlemaps/js-api-loader.This may result in undesirable behavior as options and script parameters may not match.""
    const { Map } = (await loader.importLibrary(
      "maps",
    )) as google.maps.MapsLibrary;

    const response = await axios.get(
      `${import.meta.env.VITE_SERVICE_URL}/restaurants`,
    );
    restaurant.value = response.data.name;

    // Once both libraries are loaded, create the map
    map.value = new Map(document.getElementById("map"), mapOptions);
  } catch (error) {
    console.error("Error:", error);
  }
});

const search = async () => {
  if (!query.value) {
    console.error("Please enter a restaurant name");
    return;
  }

  if (!loader || !map.value) {
    console.error("Google Maps loader not provided");
    return;
  }

  try {
    const { AdvancedMarkerElement } = (await loader.importLibrary(
      "marker",
    )) as google.maps.MarkerLibrary;
    const { PlacesService } = (await loader.importLibrary(
      "places",
    )) as google.maps.PlacesLibrary;

    const request = {
      query: query.value,
      fields: ["name", "geometry"],
    };

    const service = new PlacesService(map.value);
    service.findPlaceFromQuery(
      request,
      (
        results: google.maps.places.PlaceResult[] | null,
        status: google.maps.places.PlacesServiceStatus,
      ) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
          const place = results[0];
          console.log(place);

          // Create a marker for the restaurant
          const marker = new AdvancedMarkerElement({
            position: place.geometry.location,
            map: map.value,
            title: place.name,
          });

          const infoWindow = new google.maps.InfoWindow({
            content: `<div>${place.name}</div>`,
          });

          // Show the info window when the marker is clicked
          marker.addListener("click", () => {
            infoWindow.open(map.value, marker);
          });

          map.value.setCenter(place.geometry.location);
        } else {
          console.error("Error fetching restaurant information:", status);
        }
      },
    );
  } catch (error) {
    console.error("Failed to load Google Maps:", error);
  }
};

//export { query, search };
</script>

<template>
  <div class="search-container">
    <h1>This is the Search Page</h1>
    <div class="search-input">
      <input type="text" v-model="query" placeholder="Enter restaurant name" />
      <button @click="search">Search</button>
    </div>
    <div class="map-container">
      <div id="map"></div>
    </div>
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
