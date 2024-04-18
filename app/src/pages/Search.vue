<script setup lang="ts">
import { onMounted } from "vue";
import { Loader } from "@googlemaps/js-api-loader";

onMounted(async () => {
  try {
    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
      version: "weekly",
      libraries: ["places", "maps"],
    });

    const mapOptions = {
      center: { lat: 41.92717361450195, lng: -87.6483383178711 },
      zoom: 14,
    };

    loader
      .importLibrary("maps")
      .then(() => {
        // Once the Google Maps API is loaded, create the map
        const map = new google.maps.Map(
          document.getElementById("map"),
          mapOptions,
        );

        // Add a marker to the map
        // new google.maps.Marker({
        //   position: { lat: 41.92717361450195, lng: -87.6483383178711 },
        //   map: map,
        //   title: 'My location'
        // });
      })
      .catch((error) => {
        console.error("Failed to load Google Maps:", error);
      });
  } catch (error) {
    console.error("Error:", error);
  }
});
</script>

<template>
  <div class="search-container">
    <h1>This is the Search Page</h1>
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
