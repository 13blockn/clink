import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import {
  MenuShared,
  MenuItemWithRestaurantShared,
  RestuarantDetailsDto,
} from '../../shared/types';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // NO LONGER USED
  @Get('/restaurants')
  @ApiOperation({
    summary: 'Return one restaurant from the list. Used for proof of concept',
  })
  @ApiResponse({ status: 200, description: 'A single menu object' })
  async getRestaurants(): Promise<MenuShared> {
    console.log('GetRestaurants');
    return await this.appService.getMenu();
  }

  // NO LONGER USED
  @Get('/menus')
  @ApiOperation({ summary: 'Get a single menu via restaurant name' })
  @ApiResponse({ status: 200, description: 'A single menu object' })
  async getMenusByName(
    @Query('name') name: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    console.log('GetMenusByName');
    return await this.appService.getMenusByName(name);
  }

  // NO LONGER USED
  @Get('/menus/drink')
  @ApiOperation({
    summary:
      'Get a list of menus from different restaurants that use the input liquor',
  })
  @ApiParam({ name: 'drink', description: 'Liquor name' })
  @ApiResponse({ status: 200, description: 'A list of relevant menu subsets' })
  async getMenuItemsBySpirit(
    @Query('drink') query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    console.log('GetMenuItemsBySpirit');
    return await this.appService.getRestaurantsByQuery(query);
  }

  @Get('/menus/cocktail')
  @ApiOperation({
    summary:
      'Get a list of menus from different restaurants that have a relevant cocktail',
  })
  @ApiParam({ name: 'input', description: 'Cocktail name' })
  @ApiResponse({ status: 200, description: 'A list of relevant menu subsets' })
  async getMenuItemsByCocktail(
    @Query('input') query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    console.log(`GetMenuItemsByCocktail ${query}`);
    return await this.appService.getRestaurantsByCocktail(query);
  }

  @Get('/restaurant/:id')
  @ApiOperation({ summary: 'Get restaurant details by ID' })
  @ApiParam({ name: 'id', description: 'Restaurant ID' })
  @ApiResponse({
    status: 200,
    description: 'Restaurant details. See MenuShared',
  })
  async getRestaurantDetails(
    @Param('id') menuId: string,
  ): Promise<RestuarantDetailsDto> {
    console.log('GetRestaurantDetails');
    return await this.appService.getRestaurantDetails(menuId);
  }
}
