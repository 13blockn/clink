import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Menu, MenuDocument } from './menu.schema';
import {
  MenuItemShared,
  MenuItemWithRestaurantShared,
  MenuShared,
} from '../../../shared/types';

@Injectable()
export class MenuService {
  constructor(@InjectModel(Menu.name) private menuModel: Model<MenuDocument>) {}

  async findOne(): Promise<MenuShared> {
    return this.menuModel.findOne().exec();
  }

  async getMenusByName(name: string): Promise<MenuShared[]> {
    return this.menuModel
      .find({ name: { $regex: name, $options: 'i' } })
      .exec();
  }

  async getCocktails(liquor: string): Promise<MenuItemWithRestaurantShared[]> {
    const menus = await this.menuModel.find().exec();

    const results = menus
      .map((menu: MenuShared) => ({
        menuItems: menu.menu_items.filter((menuItem) =>
          menuItem.liquor.includes(liquor),
        ),
        restaurant: menu.name,
        restaurantId: menu._id,
      }))
      .filter((menu: MenuItemWithRestaurantShared) => {
        return menu.menuItems.length > 0;
      });

    return results;
  }

  async getRestaurant(id: string): Promise<MenuShared | null> {
    try {
      const object_id = Types.ObjectId.createFromHexString(id);
      console.log(object_id);
      const menu = await this.menuModel.findById(object_id).exec();
      return menu;
    } catch (error) {
      console.error('Error fetching restaurant details:', error);
      return null;
    }
  }
}
