import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import {
  MenuItemWithRestaurantShared,
  RestuarantDetailsDto,
} from '../../shared/types';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/menus')
  @ApiOperation({ summary: 'Get a single menu via restaurant name' })
  @ApiResponse({ status: 200, description: 'A single menu object' })
  async getMenusByName(
    @Query('name') name: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    console.log(`GetMenusByName ${name}`);
    return await this.appService.getMenusByName(name);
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

  @Get('/review/:id')
  @ApiOperation({ summary: 'Get menu item details by ID' })
  @ApiParam({ name: 'itemId', description: 'Review ID' })
  @ApiResponse({
    status: 200,
    description: 'Menu Item details. See MenuShared',
  })
  async getItemDetails(@Param('id') itemId: string): Promise<any> {
    console.log(`GetItemDetails ${itemId}`);
    return await this.appService.getItemDetails(itemId);
  }
}
