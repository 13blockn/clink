import { Ref } from "vue";
import axios from "axios";
import { MenuItemWithRestaurantShared } from "../../../shared/types";

class RestaurantMapService {
  private markers: any[];

  constructor(
    private readonly loader: any,
    private readonly map: Ref<google.maps.Map | null>,
    private readonly restaurantMenu: Ref<any[]>,
    private readonly searchResults: Ref<google.maps.places.PlaceResult[]>, // This might not be necessary any more. Just depends on if place ID is really needed.
    private readonly searchResultMenus: Ref<MenuItemWithRestaurantShared[]>,
    private readonly selectedMenuItem: Ref<MenuItemWithRestaurantShared | null>,
  ) {
    this.markers = [];
  }

  // TODO: Pass in restaurantMenu, query as params here
  async search(query: Ref<string>) {
    if (!query.value) {
      console.error("Please enter a restaurant name");
      return;
    }

    if (!this.loader || !this.map.value) {
      console.error("Google Maps loader not provided");
      return;
    }

    this.clearMarkers();

    try {
      const { AdvancedMarkerElement } = (await this.loader.importLibrary(
        "marker",
      )) as google.maps.MarkerLibrary;
      const { PlacesService } = (await this.loader.importLibrary(
        "places",
      )) as google.maps.PlacesLibrary;

      const response = await axios.get(
        `${import.meta.env.VITE_SERVICE_URL}/menus?name=${query.value}`,
      );
      this.restaurantMenu.value = response.data[0].menu_items;

      const request = {
        query: query.value,
        fields: ["name", "geometry"],
      };

      const service = new PlacesService(this.map.value);
      service.findPlaceFromQuery(
        request,
        (
          results: google.maps.places.PlaceResult[] | null,
          status: google.maps.places.PlacesServiceStatus,
        ) => {
          if (status === google.maps.places.PlacesServiceStatus.OK) {
            const place = results[0];
            console.log(place);

            this.map.value.setCenter(place.geometry.location);

            const marker = new AdvancedMarkerElement({
              position: place.geometry.location,
              map: this.map.value,
              title: place.name!,
            });

            const menuItemsString = this.restaurantMenu.value
              .map((item) => `- ${item.name}`)
              .join("\n");
            // If I want to have more control over the overlay, use Popup https://developers.google.com/maps/documentation/javascript/examples/overlay-popup
            const infoWindow = new google.maps.InfoWindow({
              content: `<div style="color: black;">${menuItemsString}</div>`,
            });

            marker.addListener("click", () => {
              infoWindow.open(this.map.value, marker);
            });
          } else {
            console.error("Error fetching restaurant information:", status);
          }
        },
      );
    } catch (error) {
      console.error("Failed to load Google Maps:", error);
    }
  }

  async searchDrinks(queryDrink: Ref<string>) {
    if (!queryDrink.value) {
      console.error("Please enter a restaurant name");
      return;
    }

    if (!this.loader || !this.map.value) {
      console.error("Google Maps loader not provided");
      return;
    }

    this.clearMarkers();
    this.clearSearchResults();

    try {
      const { AdvancedMarkerElement } = (await this.loader.importLibrary(
        "marker",
      )) as google.maps.MarkerLibrary;
      const { PlacesService } = (await this.loader.importLibrary(
        "places",
      )) as google.maps.PlacesLibrary;

      const response = await axios.get(
        `${import.meta.env.VITE_SERVICE_URL}/menus/drink?drink=${queryDrink.value}`,
      );

      let count = 0;
      for (const menuItem of response.data as MenuItemWithRestaurantShared[]) {
        count++;
        if (count > 9) {
          // Limit to 10 restaurants
          break;
        }
        const request = {
          query: menuItem.restaurant,
          fields: ["name", "geometry", "place_id", "formatted_address"],
        };

        const service = new PlacesService(this.map.value);
        service.findPlaceFromQuery(
          request,
          (
            results: google.maps.places.PlaceResult[] | null,
            status: google.maps.places.PlacesServiceStatus,
          ) => {
            if (status === google.maps.places.PlacesServiceStatus.OK) {
              const place = results[0];
              this.searchResults.value.push(results[0]);
              this.searchResultMenus.value.push(menuItem);

              const marker = new AdvancedMarkerElement({
                position: place.geometry.location,
                map: this.map.value,
                title: place.name!,
              });

              marker.addListener("click", () => {
                this.selectedMenuItem.value = menuItem;
              });
              this.markers.push(marker);
            } else {
              console.error("Error fetching restaurant information:", status);
            }
          },
        );
      }
    } catch (error) {
      console.error("Failed to load Google Maps:", error);
    }
  }

  async searchCocktails(queryCocktail: Ref<string>) {
    if (!queryCocktail.value) {
      console.error("Please enter a restaurant name");
      return;
    }

    if (!this.loader || !this.map.value) {
      console.error("Google Maps loader not provided");
      return;
    }

    this.clearMarkers();
    this.clearSearchResults();

    try {
      const { AdvancedMarkerElement } = (await this.loader.importLibrary(
        "marker",
      )) as google.maps.MarkerLibrary;
      const { PlacesService } = (await this.loader.importLibrary(
        "places",
      )) as google.maps.PlacesLibrary;

      const response = await axios.get(
        `${import.meta.env.VITE_SERVICE_URL}/menus/cocktail?input=${queryCocktail.value}`,
      );

      let count = 0;
      for (const menuItem of response.data as MenuItemWithRestaurantShared[]) {
        count++;
        if (count > 9) {
          // Limit to 10 restaurants
          break;
        }
        const request = {
          query: menuItem.restaurant,
          fields: ["name", "geometry", "place_id", "formatted_address"],
        };

        const service = new PlacesService(this.map.value);
        service.findPlaceFromQuery(
          request,
          (
            results: google.maps.places.PlaceResult[] | null,
            status: google.maps.places.PlacesServiceStatus,
          ) => {
            if (status === google.maps.places.PlacesServiceStatus.OK) {
              const place = results[0];
              this.searchResults.value.push(results[0]);
              this.searchResultMenus.value.push(menuItem);

              const marker = new AdvancedMarkerElement({
                position: place.geometry.location,
                map: this.map.value,
                title: place.name!,
              });

              marker.addListener("click", () => {
                this.selectedMenuItem.value = menuItem;
              });
              this.markers.push(marker);
            } else {
              console.error("Error fetching restaurant information:", status);
            }
          },
        );
      }
    } catch (error) {
      console.error("Failed to load Google Maps:", error);
    }
  }

  private clearMarkers() {
    this.markers.forEach((marker) => {
      marker.setMap(null);
    });

    this.markers = [];
  }

  private clearSearchResults() {
    this.searchResults.value = [];
    this.searchResultMenus.value = [];
  }
}

export default RestaurantMapService;
