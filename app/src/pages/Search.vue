<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Loader } from "@googlemaps/js-api-loader";
import axios from "axios";

const restaurant = ref("");
onMounted(async () => {
  try {
    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
      version: "weekly",
      libraries: ["places", "maps", "marker"], // This can't dynamically change, import all necessary libraries once at runtime
    });

    const mapOptions = {
      center: { lat: 41.92717361450195, lng: -87.6483383178711 },
      zoom: 14,
      mapId: 'DEMO_MAP_ID'
    };

      // TODO: The second import load causes an unecessary load
      // "Google Maps already loaded outside @googlemaps/js-api-loader.This may result in undesirable behavior as options and script parameters may not match.""
      const { Map } = await loader.importLibrary("maps") as google.maps.MapsLibrary;
    const { AdvancedMarkerElement } = await loader.importLibrary("marker") as google.maps.MarkerLibrary;
    const { PlacesService } = await loader.importLibrary("places") as google.maps.PlacesLibrary;

    const response = await axios.get(`${import.meta.env.VITE_SERVICE_URL}/restaurants`);
    restaurant.value = response.data.name;

  // Once both libraries are loaded, create the map
  const map = new Map(
    document.getElementById("map"),
    mapOptions,
  );

  const request = {
      query: restaurant.value,
      fields: ['name', 'geometry']
    };

    const service = new PlacesService(map);
    service.findPlaceFromQuery(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK) {
        const place = results[0];
        console.log(place);

        // Create a marker for the restaurant
        new AdvancedMarkerElement({
          position: place.geometry.location,
          map: map,
          title: place.name
        });

        map.setCenter(place.geometry.location);
      } else {
        console.error('Error fetching restaurant information:', status);
      }
    });

  // Add a marker to the map using the AdvancedMapMarker class
  // new AdvancedMarkerElement({
  //   position: { lat: 41.92717361450195, lng: -87.6483383178711 },
  //   map: map,
  //   title: 'My location'
  // });
  } catch (error) {
    console.error("Error:", error);
  }
});
</script>

<template>
  <div class="search-container">
    <h1>This is the Search Page</h1>
    <h2> {{restaurant}} </h2>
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
