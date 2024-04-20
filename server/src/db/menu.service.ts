import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu, MenuDocument, MenuItemWithRestaurant } from './menu.schema';
import { LiquorType } from '../types/liquors';

@Injectable()
export class MenuService {
  constructor(@InjectModel(Menu.name) private menuModel: Model<MenuDocument>) {}

  async findOne(): Promise<Menu> {
    return this.menuModel.findOne().exec();
  }

  async getMenusByName(name: string): Promise<Menu[]> {
    return this.menuModel
      .find({ name: { $regex: name, $options: 'i' } })
      .exec();
  }

  async getCocktails(liquor: LiquorType): Promise<MenuItemWithRestaurant[]> {
    // Find all menus
    const menus = await this.menuModel.find().exec();

    // Flatten menu items from all menus into a single array and map to MenuItemWithRestaurant
    const allMenuItems: MenuItemWithRestaurant[] = menus.flatMap((menu) =>
      menu.menu_items.map((menuItem) => ({
        menuItem,
        restaurant: menu.name,
      })),
    );

    const menuItemsWithLiquorType = allMenuItems.filter(({ menuItem }) =>
      menuItem.liquor.includes(liquor),
    );

    return menuItemsWithLiquorType;
  }
}
