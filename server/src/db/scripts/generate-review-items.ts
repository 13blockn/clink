import { Menu, MenuItem, MenuSchema } from '../menu.schema';
import { MenuItemReview, MenuItemReviewSchema } from '../review.schema';
import mongoose, { Model } from 'mongoose';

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
    const menus = await MenuModel.find({
      'menu_items.0.reviewId': { $exists: false },
    });

    for (const menu of menus) {
      console.log(menu.name);
      // MenuItem does not actually contain _id
      for (const menuItem of menu.menu_items) {
        fixData(menuItem);
        if (menuItem.reviewId !== undefined) {
          console.log(
            `item has been migrated, skip migration of menu ${menu.name}`,
          );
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

        const response: MenuItemReview =
          await MenuItemReviewModel.create(menuItemReview);
        const reviewId = response._id;

        menuItem.reviewId = reviewId;
      }

      await menu.save();
    }

    console.log('Conversion completed successfully.');
  } catch (error) {
    console.error('Error converting menus to MenuItemReviews:', error);
  }
}

// A bunch of one off solutions to help standardize liquor data
function fixData(menuItem: MenuItem) {
  if (!menuItem.cost) {
    menuItem.cost = 'Unknown';
  }

  if (menuItem.liquor[0] && menuItem.liquor[0].toLowerCase() === 'cachaça') {
    menuItem.liquor = ['rum'];
  }

  if (menuItem.liquor[0] === 'cachaca') {
    menuItem.liquor[0] = 'rum';
  }

  if (
    menuItem.liquor[0] === 'merlot' ||
    menuItem.liquor[0] === 'moscato' ||
    menuItem.liquor[0] === 'amarone' ||
    menuItem.liquor[0] === 'dolcetto' ||
    menuItem.liquor[0] === 'nebbiolo' ||
    menuItem.liquor[0] === 'perricone' ||
    menuItem.liquor[0] === 'chianti' ||
    menuItem.liquor[0] === 'barbera' ||
    menuItem.liquor[0] === 'primitivo' ||
    menuItem.liquor[0] === "nero d'avola" ||
    menuItem.liquor[0] === 'sauvignon blanc' ||
    menuItem.liquor[0] === 'friulano' ||
    menuItem.liquor[0] === 'gewurztraminer' ||
    menuItem.liquor[0] === 'vermentino' ||
    menuItem.liquor[0] === 'chardonnay' ||
    menuItem.liquor[0] === 'sangiovese' ||
    menuItem.liquor[0] === 'pinot nero' ||
    menuItem.liquor[0] === 'montepulciano' ||
    menuItem.liquor[0] === 'pinot grigio'
  ) {
    menuItem.liquor = ['wine'];
  }

  if (menuItem.liquor[0] === 'amaretto') {
    menuItem.liquor[0] = 'liqueur';
  }

  if (
    menuItem.liquor[1] === 'fernet' ||
    menuItem.liquor[1] === 'chartreuse' ||
    menuItem.liquor[1] === 'yuzu liqueur' ||
    menuItem.liquor[1] === 'aguardiente'
  ) {
    menuItem.liquor[1] = 'liqueur';
  }

  if (menuItem.liquor[2] === 'orange curacao') {
    menuItem.liquor[2] = 'liqueur';
  }

  if (menuItem.liquor[0] && menuItem.liquor[0].toLowerCase() === 'pisco') {
    menuItem.liquor = ['brandy'];
  }

  if (
    menuItem.liquor[0] &&
    menuItem.liquor[0].toLowerCase() === 'irish whiskey'
  ) {
    menuItem.liquor = ['whiskey'];
  }

  if (menuItem.liquor[1] === 'Irish whiskey') {
    menuItem.liquor[1] = 'whiskey';
  }

  if (menuItem.liquor[0] === 'rye whiskey') {
    menuItem.liquor[0] = 'rye';
  }

  if (menuItem.liquor[1] === 'rye whiskey') {
    menuItem.liquor[1] = 'rye';
  }

  if (menuItem.liquor[1] === 'Scotch whisky') {
    menuItem.liquor[1] = 'scotch';
  }

  if (menuItem.liquor[2] === 'fernet') {
    menuItem.liquor[2] = 'liqueur';
  }

  if (menuItem.liquor[0] === 'sotol' || menuItem.liquor[0] === 'raicilla') {
    menuItem.liquor = ['tequila'];
  }

  if (menuItem.liquor[0] === 'Jager') {
    menuItem.liquor = ['liqueur'];
  }
}

convertMenusToMenuItemReviews();
