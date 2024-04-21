import { Controller, Get, Param, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { MenuShared, MenuItemWithRestaurantShared } from '../../shared/types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/restaurants')
  async getRestaurants(): Promise<MenuShared> {
    console.log('GetRestaurants');
    return await this.appService.getMenu();
  }

  @Get('/menus')
  async getMenusByName(@Query('name') name: string): Promise<MenuShared[]> {
    console.log('GetMenusByName');
    return await this.appService.getMenusByName(name);
  }

  // Start simple. Assume liquor input, return resturants that have said liquor + the specific drinks of that liquor type
  @Get('/menus/drink')
  async getMenuItemsByCocktail(
    @Query('drink') query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    console.log('GetMenuItemsByCocktail');
    return await this.appService.getRestaurantsByQuery(query);
  }

  @Get('/restaurant/:id')
  async getRestaurantDetails(@Param('id') menuId: string): Promise<MenuShared> {
    console.log('GetRestaurantDetails');
    return await this.appService.getRestaurantDetails(menuId);
  }
}
