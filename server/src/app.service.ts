import { Injectable } from '@nestjs/common';
import { MenuService } from './db/menu.service';
import {
  MenuShared,
  MenuItemWithRestaurantShared,
  RestuarantDetailsDto,
} from '../../shared/types';
import OpenAI from 'openai';
import { LiquorType } from './types/liquors';
import { Client, PlaceInputType } from '@googlemaps/google-maps-services-js';
import googleAxiosInstance from './gateways/google.maps.gateway';

@Injectable()
export class AppService {
  constructor(private readonly menuService: MenuService) {}

  async getMenu(): Promise<MenuShared> {
    return this.menuService.findOne();
  }

  async getMenusByName(name: string): Promise<MenuShared[]> {
    return await this.menuService.getMenusByName(name);
  }

  // Start simple. Assume liquor input, return resturants that have said liquor + the specific drinks of that liquor type
  async getRestaurantsByQuery(
    query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    const liquor: LiquorType = query as LiquorType;
    if (!liquor) {
      throw new Error(`Liquor type not recognized: ${query}`);
    }

    return await this.menuService.getCocktails(liquor);
  }

  async getRestaurantDetails(id: string): Promise<RestuarantDetailsDto> {
    // TODO: Add integration with google places API for more enriched data
    const clinkDetails = await this.menuService.getRestaurant(id);
    const client = new Client({ axiosInstance: googleAxiosInstance });

    try {
      const findPlaceResponse = await client.findPlaceFromText({
        params: {
          key: process.env.GOOGLE_MAPS_API_KEY,
          input: clinkDetails.name,
          inputtype: PlaceInputType.textQuery,
          fields: ['place_id'],
        },
      });
      /**
       * Example response, will need to use details API for more info, it would be best to maintain some sort of map between mongoDB ID and place_id.
       * {
  candidates: [
    {
      formatted_address: '435 N Clark St, Chicago, IL 60654, United States',
      name: 'Three Dots and a Dash',
      place_id: 'ChIJiX4KgLEsDogR8gugSnSptzY'
    }
  ],
  status: 'OK'
}

       */
      // TODO: Add some error handling for no candidates found, or more than 1.
      const detailsResponse = await client.placeDetails({
        params: {
          place_id: findPlaceResponse.data.candidates[0].place_id,
          key: process.env.GOOGLE_MAPS_API_KEY,
          fields: [
            'name',
            'formatted_address',
            'geometry',
            'website',
            'opening_hours',
            'rating',
            'photos',
          ],
        },
      });

      // Should include status check before continuing
      const result = detailsResponse.data.result;

      const fullDetails: RestuarantDetailsDto = {
        googleName: result.name,
        address: result.formatted_address,
        geometry: result.geometry,
        website: result.website,
        openingHours: result.opening_hours,
        googleRating: result.rating,
        googlePhotos: result.photos,
        ...clinkDetails,
      };

      return fullDetails;
    } catch (err: any) {
      console.log(err);
      throw err;
    }
  }

  // Eventually use LLM to more flexibly process the input
  /*
  private async inerpretQuery(query: string): Promise<string[]> {

    const openai = new OpenAI();

    const completion = await openai.chat.completions.create({
      messages: [{ role: "system", content: "You are a helpful assistant." }],
      model: "gpt-3.5-turbo",
    });
    // "liquor": ["vodka", "tequila", "rum", "gin", "whiskey", "sake", "wine", "beer", "cognac", "cider", "prosecco", "liqueur", "champagne", "sparkling wine"],
  
    console.log(completion.choices[0]);
    return ['foo'];
    
  }*/
}
