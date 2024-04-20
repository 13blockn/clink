// searchFunctions.ts
import axios from "axios";
import { Loader } from "@googlemaps/js-api-loader";
import { MenuItemWithRestaurantShared } from "../../../shared/types";

export const search = async (
  query: string,
  loader: Loader,
  map: google.maps.Map | null,
  restaurant_menu: any, // Adjust the type as needed
  apiUrl: string,
) => {
  if (!query) {
    console.error("Please enter a restaurant name");
    return;
  }

  if (!loader || !map) {
    console.error("Google Maps loader or map not provided");
    return;
  }

  try {
    const { PlacesService } = (await loader.importLibrary(
      "places",
    )) as google.maps.PlacesLibrary;

    const response = await axios.get(
      `${apiUrl}/menus?name=${query}`,
    );
    restaurant_menu.value = response.data[0].menu_items;

    const request = {
      query: query,
      fields: ["name", "geometry"],
    };

    const service = new PlacesService(map);
    service.findPlaceFromQuery(
      request,
      handlePlaceSearchResults,
    );
  } catch (error) {
    console.error("Failed to load Google Maps:", error);
  }
};

export const searchDrinks = async (
  queryDrink: string,
  loader: Loader,
  map: google.maps.Map | null,
  clearMarkers: () => void,
  apiUrl: string,
) => {
  if (!queryDrink) {
    console.error("Please enter a restaurant name");
    return;
  }

  if (!loader || !map) {
    console.error("Google Maps loader or map not provided");
    return;
  }

  clearMarkers();

  try {
    const { PlacesService } = (await loader.importLibrary(
      "places",
    )) as google.maps.PlacesLibrary;

    const response = await axios.get(
      `${apiUrl}/menus/drink?drink=${queryDrink}`,
    );

    let count = 0;
    const uniqueRestaurants = new Set<string>();
    for (const menuItem of response.data as MenuItemWithRestaurantShared[]) {
      if (uniqueRestaurants.has(menuItem.restaurant)) {
        continue;
      } else {
        uniqueRestaurants.add(menuItem.restaurant);
        count++;
      }
      if (count > 5) {
        // Limit to 5 restaurants
        break;
      }
      const request = {
        query: menuItem.restaurant,
        fields: ["name", "geometry"],
      };

      const service = new PlacesService(map);
      service.findPlaceFromQuery(
        request,
        handlePlaceSearchResults,
      );
    }
  } catch (error) {
    console.error("Failed to load Google Maps:", error);
  }
};

// Function to handle place search results
const handlePlaceSearchResults = (
  results: google.maps.places.PlaceResult[] | null,
  status: google.maps.places.PlacesServiceStatus,
) => {
  if (status === google.maps.places.PlacesServiceStatus.OK) {
    const place = results[0];
    // Adjust your logic for handling place search results here
  } else {
    console.error("Error fetching restaurant information:", status);
  }
};
