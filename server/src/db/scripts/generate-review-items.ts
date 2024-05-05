import { Menu, MenuSchema } from '../menu.schema';
import { MenuItemReview, MenuItemReviewSchema } from '../review.schema';
import mongoose, { Model } from 'mongoose';

// Probably need to add connection string
async function convertMenusToMenuItemReviews() {
  console.log("begin function");

  mongoose.connect('CONNECTION_STRING', {
    dbName: 'clink',
  });
  console.log('Connected to DB');
  const MenuModel: Model<Menu> = mongoose.model<Menu>('Menu', MenuSchema);
  const MenuItemReviewModel: Model<MenuItemReview> =
    mongoose.model<MenuItemReview>('MenuItemReview', MenuItemReviewSchema);
  console.log('created models');
  try {
    const menus = await MenuModel.find().limit(1);

    console.log('found menu');
    let num = 0;
    for (const menu of menus) {
      if (num > 1) {
        break;
      }
      //console.log(menu);
      // MenuItem does not actually contain _id
      for (const menuItem of menu.menu_items) {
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

        console.log(response);
        break;
      }

      console.log(menu.menu_items[0]);

      await menu.save(); // This fails because of lack of _id
      num++;
    }

    console.log('Conversion completed successfully.');
  } catch (error) {
    console.error('Error converting menus to MenuItemReviews:', error);
  }
  
}

convertMenusToMenuItemReviews();
