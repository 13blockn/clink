import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Menu, MenuDocument, MenuItem } from './menu.schema';
import {
  MenuItemShared,
  MenuItemWithRestaurantShared,
  MenuShared,
} from '../../../shared/types';
import { levenshteinDistance } from './levenshtein';
import {
  MenuItemReview,
  Review,
  ReviewMenuItemAssociation,
} from './review.schema';
import { User } from './user.schema';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MenuService {
  constructor(
    @InjectModel(Menu.name) private menuModel: Model<MenuDocument>,
    @InjectModel(MenuItemReview.name)
    private reviewModel: Model<MenuItemReview>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  async findOne(): Promise<MenuShared> {
    return this.menuModel.findOne().exec();
  }

  async getMenusByName(name: string): Promise<MenuItemWithRestaurantShared[]> {
    const menus = await this.menuModel
      .find({ name: { $regex: name, $options: 'i' } })
      .exec();

    return menus.map((menu: MenuShared) => {
      return {
        menuItems: menu.menu_items.filter(
          (menuItem) =>
            menuItem.beverageType[0] !== 'beer' &&
            menuItem.beverageType[0] !== 'wine', // Will need to data clean for this method
        ),
        relevantMenuItems: [],
        otherItems: [], // TODO track non filtered items
        restaurant: menu.name,
        restaurantId: menu._id,
      };
    });
  }

  async getCocktails(liquor: string): Promise<MenuItemWithRestaurantShared[]> {
    const menus = await this.menuModel.find().exec();

    const results = menus
      .map((menu: MenuShared) => ({
        menuItems: menu.menu_items.filter((menuItem) =>
          menuItem.liquor.includes(liquor),
        ),
        relevantMenuItems: menu.menu_items.filter((menuItem) =>
          menuItem.liquor.includes(liquor),
        ),
        otherItems: menu.menu_items.filter(
          (menuItem) => !menuItem.liquor.includes(liquor),
        ),
        restaurant: menu.name,
        restaurantId: menu._id,
      }))
      .filter((menu: MenuItemWithRestaurantShared) => {
        return menu.relevantMenuItems.length > 0;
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
      {
        $limit: 100,
      },
    ];
    const response = await this.menuModel.aggregate(atlasSearchQuery);
    const results: MenuItemWithRestaurantShared[] = [];
    for (const menu of response) {
      const filteredMenuItems = menu.menu_items.filter(
        (menuItem: MenuItemShared) => {
          const categorySimilarity = this.calculateSimilarity(
            menuItem['cocktail-category'],
            query,
          );

          const nameSimilarity = this.calculateSimilarity(menuItem.name, query);

          const similarityThreshold = 0.7;
          const nameSimilarityThreshold = 0.5;
          return (
            categorySimilarity >= similarityThreshold ||
            nameSimilarity >= nameSimilarityThreshold
          );
        },
      );

      if (filteredMenuItems.length > 0) {
        results.push({
          menuItems: filteredMenuItems,
          relevantMenuItems: filteredMenuItems,
          otherItems: [], // TODO track non filtered items
          restaurant: menu.name,
          restaurantId: menu._id,
        });
      }
    }

    return results;
  }

  // This is horrible and should actually leverage mongoDB for the sorting/ranking
  async getCocktailsWithSortedReviews(
    query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    const cocktails = await this.getCocktailsTextSearch(query);

    // Fetch reviews for all relevant menu items
    const reviewPromises = cocktails.flatMap((cocktail) =>
      cocktail.relevantMenuItems.map((menuItem) =>
        this.getReview(menuItem.reviewId).catch(() => null),
      ),
    );

    const reviews = await Promise.all(reviewPromises);

    // Create a map for easy lookup
    const reviewMap = new Map(
      reviews.filter(Boolean).map((review) => [review.id, review]),
    );

    cocktails.forEach((cocktail) => {
      cocktail.relevantMenuItems.sort((item1, item2) => {
        const review1 = reviewMap.get(item1.reviewId);
        const review2 = reviewMap.get(item2.reviewId);

        const reviewCount1 = review1 ? review1.numberOfReviews : 0;
        const reviewCount2 = review2 ? review2.numberOfReviews : 0;

        return reviewCount2 - reviewCount1;
      });
    });

    cocktails.sort((cocktail1, cocktail2) => {
      const review1 = reviewMap.get(cocktail1.relevantMenuItems[0].reviewId);
      const review2 = reviewMap.get(cocktail2.relevantMenuItems[0].reviewId);

      const averageRating1 = review1 ? review1.averageRating : 0;
      const averageRating2 = review2 ? review2.averageRating : 0;

      const reviewCount1 = review1 ? review1.numberOfReviews : 0;
      const reviewCount2 = review2 ? review2.numberOfReviews : 0;

      // Calculate weighted score: 75% averageRating, 25% numberOfReviews
      const weightedScore1 = averageRating1 * 0.75 + reviewCount1 * 0.25;
      const weightedScore2 = averageRating2 * 0.75 + reviewCount2 * 0.25;

      return weightedScore2 - weightedScore1; // Descending order
    });

    return cocktails;
  }

  calculateSimilarity(str1: string, str2: string): number {
    if (!str1 || !str2) return 0;

    const str1Upper = str1.toUpperCase();
    const str2Upper = str2.toUpperCase();

    const distance = levenshteinDistance(str1Upper, str2Upper);
    // Calculate similarity (1 - normalized distance)
    return 1 - distance / Math.max(str1.length, str2.length);
  }

  async getRestaurant(id: string): Promise<MenuShared | null> {
    try {
      // TODO: Make menu extend document and then I won't have to do this weird object_Id creation
      const object_id = Types.ObjectId.createFromHexString(id);
      const menu = await this.menuModel.findById(object_id).exec();
      return menu.toObject();
    } catch (error) {
      console.error('Error fetching restaurant details:', error);
      return null;
    }
  }

  async getMenuItem(id: string): Promise<MenuItemReview> {
    try {
      const reviewItem = await this.reviewModel.findById(id).exec();
      console.log(reviewItem);
      return reviewItem.toObject();
    } catch (error) {
      console.error('Error fetching menu item review details', error);
      return null;
    }
  }

  async postReview(
    id: string,
    profileId: string,
    reviewText: string,
    starRating: number,
  ) {
    try {
      const menuItemReview = await this.reviewModel.findById(id);

      if (!menuItemReview) {
        throw new Error('MenuItemReview not found');
      }

      const uuid = uuidv4();

      const review: Review = {
        id: uuid,
        reviewerUsername: profileId,
        dateReviewed: new Date(),
        reviewText: reviewText,
        starRating: starRating,
      };

      menuItemReview.reviews.push(review);
      menuItemReview.numberOfReviews = menuItemReview.reviews.length;
      menuItemReview.averageRating =
        menuItemReview.reviews.reduce(
          (total, review) => total + review.starRating,
          0,
        ) / menuItemReview.reviews.length;

      await menuItemReview.save();
      // After saving item, need to update user.schema. At least with review ID, maybe more
      const user: User = await this.userModel.findOne({
        profileId,
      });

      user.reviewIds.push({
        reviewId: review.id,
        menuItemReviewId: menuItemReview.id,
      });

      await user.save();
    } catch (error) {
      throw new Error(`Error posting review: ${error.message}`);
    }
  }

  async getReview(reviewId: string): Promise<MenuItemReview> {
    try {
      const menuItemReview = await this.reviewModel.findById(reviewId);

      if (!menuItemReview) {
        throw new Error('MenuItemReview not found');
      }

      return menuItemReview;
    } catch (err) {
      console.log(
        `Unable to find review for menuItemReviewId: ${reviewId}`,
        err,
      );
      throw err;
    }
  }
}
