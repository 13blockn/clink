import { Menu, MenuSchema } from '../menu.schema';
import { MenuItemReview, MenuItemReviewSchema } from '../review.schema';
import mongoose, { Model } from 'mongoose';

// Probably need to add connection string
async function convertMenusToMenuItemReviews() {
  mongoose.connect('REDACTED', {
    dbName: 'clink',
  });
  console.log('Connected to DB');
  const MenuModel: Model<Menu> = mongoose.model<Menu>('Menu', MenuSchema);
  const MenuItemReviewModel: Model<MenuItemReview> =
    mongoose.model<MenuItemReview>('MenuItemReview', MenuItemReviewSchema);
  console.log('created models');
  try {
    const menus = await MenuModel.find();

    for (const menu of menus) {
      //console.log(menu);
      // MenuItem does not actually contain _id
      for (const menuItem of menu.menu_items) {
        if (menuItem.reviewId !== undefined) {
          console.log(`item has been migrated, skip migration of menu ${menu.name}`);
          break;
        }
        const menuItemReview = {
          name: menuItem.name,
          restaurant: menu.name,
          description: menuItem.description,
          numberOfReviews: 0,
          averageRating: 0,
          reviews: [],
        };
        //console.log(menuItemReview);

        const response: MenuItemReview = await MenuItemReviewModel.create(menuItemReview);
        const reviewId = response._id;

        menuItem.reviewId = reviewId;
      }

      //console.log(menu.menu_items[0]);

      await menu.save();
    }

    console.log('Conversion completed successfully.');
  } catch (error) {
    console.error('Error converting menus to MenuItemReviews:', error);
  }
  
}

convertMenusToMenuItemReviews();
