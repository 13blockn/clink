import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu, MenuDocument } from './menu.schema';
import { MenuItemShared, MenuItemWithRestaurantShared, MenuShared } from '../../../shared/types';

@Injectable()
export class MenuService {
  constructor(@InjectModel(Menu.name) private menuModel: Model<MenuDocument>) {}

  async findOne(): Promise<Menu> {
    return this.menuModel.findOne().exec();
  }

  async getMenusByName(name: string): Promise<MenuShared[]> {
    return this.menuModel
      .find({ name: { $regex: name, $options: 'i' } })
      .exec();
  }

  async getCocktails(liquor: string): Promise<MenuItemWithRestaurantShared[]> {
    const menus = await this.menuModel.find().exec();

    // This now fails, I'm guessing it has to do with the typing?
    const results = menus.map((menu: MenuShared) => ({
      menuItems: menu.menu_items.filter((menuItem) => menuItem.liquor.includes(liquor)),
      restaurant: menu.name,
    })).filter((menu: MenuItemWithRestaurantShared) => {
      return menu.menuItems.length > 0
    });

    return results;
  }
}
