<script setup lang="ts">
import { onMounted, ref, shallowRef } from "vue";
import { Loader } from "@googlemaps/js-api-loader";
import axios from "axios";
import MenuItemModal from "../components/MenuItemModal.vue";
import { MenuItemWithRestaurantShared } from "../../../shared/types";

const restaurant_menu = ref([]);
const map = shallowRef<google.maps.Map | null>(null);
const query = ref("");
const queryDrink = ref("");
const selectedMenuItem = ref<MenuItemWithRestaurantShared | null>(null); // MenuItem

const loader = new Loader({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
  version: "weekly",
  libraries: ["places", "maps", "marker"], // This can't dynamically change, import all necessary libraries once at runtime
});

let markers: any[] = [];
onMounted(async () => {
  try {
    // Styles doesn't work here, need to set up in cloud console. I need a map ID to show markers.
    // Google Maps JavaScript API: A Map's styles property cannot be set when a mapId is present. When a mapId is present, Map styles are controlled via the cloud console.
    // Please see documentation at https://developers.google.com/maps/documentation/javascript/styling#cloud_tooling
    const mapOptions = {
      center: { lat: 41.92717361450195, lng: -87.6483383178711 },
      zoom: 14,
      mapId: "DEMO_MAP_ID",
      styles: [
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
      ],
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

    // TODO: Create shared types package for APIs
    const response = await axios.get(
      `${import.meta.env.VITE_SERVICE_URL}/menus?name=${query.value}`,
    );
    restaurant_menu.value = response.data[0].menu_items;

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

          map.value.setCenter(place.geometry.location);

          const marker = new AdvancedMarkerElement({
            position: place.geometry.location,
            map: map.value,
            title: place.name!,
          });

          const menuItemsString = restaurant_menu.value
            .map((item) => `- ${item.name}`)
            .join("\n");
          // If I want to have more control over the overlay, use Popup https://developers.google.com/maps/documentation/javascript/examples/overlay-popup
          const infoWindow = new google.maps.InfoWindow({
            content: `<div style="color: black;">${menuItemsString}</div>`,
          });

          marker.addListener("click", () => {
            infoWindow.open(map.value, marker);
          });
        } else {
          console.error("Error fetching restaurant information:", status);
        }
      },
    );
  } catch (error) {
    console.error("Failed to load Google Maps:", error);
  }
};

const searchDrinks = async () => {
  if (!queryDrink.value) {
    console.error("Please enter a restaurant name");
    return;
  }

  if (!loader || !map.value) {
    console.error("Google Maps loader not provided");
    return;
  }

  clearMarkers();

  try {
    const { AdvancedMarkerElement } = (await loader.importLibrary(
      "marker",
    )) as google.maps.MarkerLibrary;
    const { PlacesService } = (await loader.importLibrary(
      "places",
    )) as google.maps.PlacesLibrary;

    // TODO: Create shared types package for APIs
    const response = await axios.get(
      `${import.meta.env.VITE_SERVICE_URL}/menus/drink?drink=${queryDrink.value}`,
    );

    let count = 0;
    for (const menuItem of response.data as MenuItemWithRestaurantShared[]) {
      count++;
      console.log(menuItem);
      if (count > 9) {
        // Limit to 10 restaurants
        break;
      }
      const request = {
        query: menuItem.restaurant,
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

            const marker = new AdvancedMarkerElement({
              position: place.geometry.location,
              map: map.value,
              title: place.name!,
            });

            marker.addListener("click", () => {
              selectedMenuItem.value = menuItem;
            });
            markers.push(marker);
          } else {
            console.error("Error fetching restaurant information:", status);
          }
        },
      );
    }
  } catch (error) {
    console.error("Failed to load Google Maps:", error);
  }
};

const clearMarkers = () => {
  markers.forEach((marker) => {
    marker.setMap(null);
  });

  markers = [];
};
</script>

<template>
  <div class="search-container">
    <h1>Your Favorite Drink Awaits</h1>
    <div class="search-input">
      <input type="text" v-model="query" placeholder="Enter restaurant name" />
      <button @click="search">Search Restaurants</button>
    </div>
    <div class="search-cocktail-input">
      <input
        type="text"
        v-model="queryDrink"
        placeholder="Enter restaurant name"
      />
      <button @click="searchDrinks">Search By Drink</button>
    </div>
    <div class="map-container">
      <div id="map"></div>
    </div>
    <menu-item-modal
      v-if="selectedMenuItem"
      :menu-item="selectedMenuItem"
      @close="selectedMenuItem = null"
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
