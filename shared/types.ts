export type MenuItemShared = {
  _id: string;
  name: string;
  description: string;
  cost: string;
  liquor: string[];
  beverageType: string[];
  cocktailCategory?: string;
  reviewId?: string; // Make required
}

export type MenuShared = {
  _id: string;
  menu_items: MenuItemShared[];
  url: string;
  name: string;
  model: string;
  preProcessorType?: string;
  prePreprocessorDescriptor?: string;
}

export type MenuItemWithRestaurantShared = {
  menuItems: MenuItemShared[]; // TODO: Remove from object
  relevantMenuItems: MenuItemShared[];
  otherItems: MenuItemShared[];
  restaurant: string;
  restaurantId: string;
}

// TODO: Separate menu items into RelevantItems and OtherItems
export type RestuarantDetailsDto = MenuShared & {
  website: string;
  googleName: string;
  address: string;
  geometry: any;
  openingHours: any;
  googleRating: any;
  googlePhotos: any;
}

// This list is a subset of what is stored in the backend
export enum LiquorType {
  Vodka = 'vodka',
  Tequila = 'tequila',
  Rum = 'rum',
  Gin = 'gin',
  Whiskey = 'whiskey',
  Sake = 'sake',
  Wine = 'wine',
  Beer = 'beer',
  Cognac = 'cognac',
  Cider = 'cider',
  Prosecco = 'prosecco',
  Liqueur = 'liqueur',
  Champagne = 'champagne',
  SparklingWine = 'sparkling wine',
}

export class MenuItemReviewShared {
  _id: string;

  name: string;
  restaurant: string;
  description: string;
  numberOfReviews: number;
  averageRating: number;
  reviews: ReviewShared[];
}

export class ReviewShared {
  reviewerUsername: string;
  dateReviewed: Date;
  reviewText: string;
  starRating: number;
  photoUrl?: string;
}

export class PostReviewDto {
  profileId: string;
  reviewText: string;
  starRating: number;
}