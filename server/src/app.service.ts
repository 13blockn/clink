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
import { determineQueryContext } from './decision.engine';

@Injectable()
export class AppService {
  constructor(private readonly menuService: MenuService) {}

  async getMenu(): Promise<MenuShared> {
    return this.menuService.findOne();
  }

  async getMenusByName(name: string): Promise<MenuItemWithRestaurantShared[]> {
    return await this.menuService.getMenusByName(name);
  }

  async getItemsByLiquorType(
    query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    // I think it's only matching one LiquorType per input. This was copied pulled from ChatGPT
    const pattern = new RegExp(
      Object.values(LiquorType)
        .map((type) => `\\b${type}\\b`)
        .join('|'),
      'ig',
    );
    const items: MenuItemWithRestaurantShared[] = [];
    const matches = query.match(pattern);
    if (!matches) {
      throw new Error(`Liquor type not recognized: ${query}`);
    }
    for (const match of matches) {
      const liquor: LiquorType = match as LiquorType;
      const cocktails: MenuItemWithRestaurantShared[] =
        await this.menuService.getCocktails(liquor);
      items.push(...cocktails);
    }

    return items;
  }

  async getRestaurantsByCocktail(
    query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    const queryContext = determineQueryContext(query);

    // We probably want to be a bit smarter with query context in the case where two options meet the threshold.
    if (queryContext.isCocktail) {
      return await this.menuService.getCocktailsWithSortedReviews(query);
    } else if (queryContext.isLiquorType) {
      return await this.getItemsByLiquorType(query);
    } else {
      return await this.getMenusByName(query);
    }
  }

  async getRestaurantDetails(id: string): Promise<RestuarantDetailsDto> {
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

      return {
        ...clinkDetails,
        googleName: result.name,
        address: result.formatted_address,
        geometry: result.geometry,
        website: result.website,
        openingHours: result.opening_hours,
        googleRating: result.rating,
        googlePhotos: result.photos,
      };
    } catch (err: any) {
      console.log(err);
      throw err;
    }
  }

  async getItemDetails(id: string): Promise<any> {
    return await this.menuService.getMenuItem(id);
  }

  async postReview(
    id: string,
    profileId: string,
    reviewText: string,
    starRating: number,
  ) {
    return await this.menuService.postReview(
      id,
      profileId,
      reviewText,
      starRating,
    );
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
