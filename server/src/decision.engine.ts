import { cocktailKeywords } from '../../shared/cocktails';

export interface QueryContext {
  isRestaurant: boolean;
  isCocktail: boolean;
  isLiquorType: boolean;
}

export function determineQueryContext(inputText: string): QueryContext {
  // Predefined lists of keywords
  const restaurantKeywords = ['restaurant', 'menu', 'place'];
  // Comprehensive list of cocktail names

  const liquorTypeKeywords = [
    'vodka',
    'tequila',
    'rum',
    'gin',
    'whiskey',
    'sake',
    'wine',
    'beer',
    'cognac',
    'cider',
    'prosecco',
    'liqueur',
    'champagne',
    'sparkling',
  ];

  // Tokenize input text
  const tokens = inputText.toLowerCase().split(/\s+/);

  // Initialize context
  const context: QueryContext = {
    isRestaurant: false,
    isCocktail: false,
    isLiquorType: false,
  };

  // Check for matches in tokens
  tokens.forEach((token) => {
    if (restaurantKeywords.includes(token)) {
      context.isRestaurant = true;
    }
    if (cocktailKeywords.includes(inputText.toLowerCase())) {
      context.isCocktail = true;
    }
    if (liquorTypeKeywords.includes(token)) {
      context.isLiquorType = true;
    }
  });

  return context;
}

export function generateQuery(inputText: string): any {
  const context = determineQueryContext(inputText);

  if (context.isRestaurant) {
    // Construct query for restaurant name
    return { name: { $regex: inputText, $options: 'i' } };
  } else if (context.isCocktail) {
    // Construct query for cocktail name
    return { 'menu_items.name': { $regex: inputText, $options: 'i' } };
  } else if (context.isLiquorType) {
    // Construct query for liquor type
    return { 'menu_items.liquor': { $in: [inputText.toLowerCase()] } };
  } else {
    // Default query
    return { $text: { $search: inputText } }; // Example of a text search query
  }
}
