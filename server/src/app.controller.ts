import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { Menu } from './db/menu.schema';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  async getHello(): Promise<string> {
    return await this.appService.getHello();
  }

  @Get('/restaurants')
  async getRestaurants(): Promise<Menu> {
    return await this.appService.getMenu();
  }

  @Get('/menus')
  async getMenusByName(@Query('name') name: string): Promise<Menu[]> {
    return await this.appService.getMenusByName(name);
  }
}
