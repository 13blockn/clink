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

  async getCocktailsTextSearch(
    query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    const atlasSearchQuery = [
      {
        $search: {
          index: 'cocktail_category',
          text: {
            query: query,
            path: {
              wildcard: '*',
            },
          },
        },
      },
    ];
    const response = await this.menuModel.aggregate(atlasSearchQuery);
    const results: MenuItemWithRestaurantShared[] = [];
    for (const menu of response) {
      const filteredMenuItems = menu.menu_items.filter(
        (menuItem: MenuItemShared) => {
          const similarity = this.calculateSimilarity(
            menuItem['cocktail-category'],
            query,
          );
          // Customize the similarity threshold as needed
          const similarityThreshold = 0.8;
          return similarity >= similarityThreshold;
        },
      );

      // Add menu items with matching cocktailCategory to results
      if (filteredMenuItems.length > 0) {
        results.push({
          menuItems: filteredMenuItems,
          restaurant: menu.name,
          restaurantId: menu._id,
        });
      }
    }

    return results;
  }

  // Function to calculate similarity between two strings
  calculateSimilarity(str1: string, str2: string): number {
    if (!str1 || !str2) return 0;

    const str1Upper = str1.toUpperCase();
    const str2Upper = str2.toUpperCase();
    // Find some utility that would use Levenshtein distance?
    const commonChars = new Set(
      [...str1Upper].filter((char) => str2Upper.includes(char)),
    );
    return commonChars.size / Math.max(str1Upper.length, str2Upper.length);
  }

  async getRestaurant(id: string): Promise<MenuShared | null> {
    try {
      const object_id = Types.ObjectId.createFromHexString(id);
      const menu = await this.menuModel.findById(object_id).exec();
      return menu.toObject();
    } catch (error) {
      console.error('Error fetching restaurant details:', error);
      return null;
    }
  }
}
