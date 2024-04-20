import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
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

    const results = menus.map((menu: MenuShared) => ({
      menuItems: menu.menu_items.filter((menuItem) => menuItem.liquor.includes(liquor)),
      restaurant: menu.name,
    })).filter((menu: MenuItemWithRestaurantShared) => {
      return menu.menuItems.length > 0
    });

    return results;
  }

  // TODO: Failing to query by ID, even when directly retrieved from the object
  async getRestaurant(id: string): Promise<MenuShared | null> {
    try {
      //const newId = (await this.findOne())._id;
      //console.log(newId);
      //const object_id = Types.ObjectId.createFromHexString(newId);
      const menu = await this.menuModel.findById(id).exec();
      //const menu = await this.menuModel.findOne({ _id: object_id }).exec();
      console.log(`Found menu ${JSON.stringify(menu)}`);
      return menu;
    } catch (error) {
      console.error('Error fetching restaurant details:', error);
      return null;
    }
  }
}
