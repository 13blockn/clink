import { Ref } from "vue";
import { MenuItemWithRestaurantShared } from "../../../shared/types";
import { useAxios } from "../axiosPlugin";

class RestaurantMapService {
  private markers: any[];

  constructor(
    private readonly loader: any,
    private readonly map: Ref<google.maps.Map | null>,
    private readonly searchResults: Ref<google.maps.places.PlaceResult[]>, // This might not be necessary any more. Just depends on if place ID is really needed.
    private readonly searchResultMenus: Ref<MenuItemWithRestaurantShared[]>,
    private readonly selectedMenuItem: Ref<MenuItemWithRestaurantShared | null>,
    private readonly hasEmptyResult: Ref<Boolean>,
  ) {
    this.markers = [];
  }

  // Need to properly handle special characters like &
  async searchCocktails(queryCocktail: string) {
    const client = useAxios();
    if (!queryCocktail) {
      console.error("Please enter a restaurant name");
      return;
    }

    if (!this.loader || !this.map.value) {
      console.error("Google Maps loader not provided");
      return;
    }

    this.clearMarkers();
    this.clearSearchResults();
    this.hasEmptyResult.value = false;

    try {
      const { AdvancedMarkerElement, PinElement } =
        (await this.loader.importLibrary(
          "marker",
        )); // Can't seem to find the type google.maps.MarkerLibrary
      const { PlacesService } = (await this.loader.importLibrary(
        "places",
      )); // Can't seem to find the type google.maps.PlaceLibrary

      const response = await client.get(
        `/menus/cocktail?input=${queryCocktail}`,
      );
      if (response.data.length === 0) {
        this.hasEmptyResult.value = true;
      }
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
              const place = results![0];
              this.searchResults.value.push(results![0]);
              this.searchResultMenus.value.push(menuItem);

              const pinElement = new PinElement({
                background: "#34A853",
                glyphColor: "#006400",
                borderColor: "#006400",
              });

              const marker = new AdvancedMarkerElement({
                position: place.geometry!.location,
                map: this.map.value,
                title: place.name!,
                content: pinElement.element,
              });

              this.map.value?.setCenter(marker.position);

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
