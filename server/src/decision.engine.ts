export interface QueryContext {
  isRestaurant: boolean;
  isCocktail: boolean;
  isLiquorType: boolean;
}

export function determineQueryContext(inputText: string): QueryContext {
  // Predefined lists of keywords
  const restaurantKeywords = ['restaurant', 'menu', 'place'];
  // Comprehensive list of cocktail names
  const cocktailKeywords = [
    'gin and tonic',
    'manhattan',
    'martini',
    'margarita',
    'mojito',
    'old fashioned',
    'cosmopolitan',
    'daiquiri',
    'screwdriver',
    'mai tai',
    'piña colada',
    'negroni',
    'whiskey sour',
    'tom collins',
    'sidecar',
    'french 75',
    'paloma',
    'bloody mary',
    'sazerac',
    'moscow mule',
    'mint julep',
    'americano',
    'irish coffee',
    'boulevardier',
    'tequila sunrise',
    'gimlet',
    'blue lagoon',
    'sex on the beach',
    'white russian',
    'long island iced tea',
    'zombie',
    'whiskey smash',
    'corpse reviver',
    'aviation',
    'painkiller',
    'dark and stormy',
    'french martini',
    'espresso martini',
    'hurricane',
    'vodka martini',
    'kir royale',
    'pisco sour',
    'aperol spritz',
    'fuzzy navel',
    'jack rose',
    'rusty nail',
    'black russian',
    'mimosa',
    'caipirinha',
    'bellini',
    'whiskey ginger',
    'champagne cocktail',
    'gin fizz',
    'kir',
    'amaretto sour',
    'appletini',
    'long island iced tea',
    'maitai',
    'seabreeze',
    'sours',
  ];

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
