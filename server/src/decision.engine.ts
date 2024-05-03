import { cocktailKeywords } from '../../shared/cocktails';
import { levenshteinDistance } from './db/levenshtein';

export interface QueryContext {
  isRestaurant: boolean;
  isCocktail: boolean;
  isLiquorType: boolean;
}

export function determineQueryContext(inputText: string): QueryContext {
  const restaurantKeywords = ['restaurant', 'menu', 'place', 'bar']; // This list is kind of pointless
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

  const context: QueryContext = {
    isRestaurant: false, // Would require google query to determine, avoid to speed up decision engine
    isCocktail: false,
    isLiquorType: false,
  };

  const restaurantSimilarity = calculateTokenSimilarity(
    tokens,
    restaurantKeywords,
    inputText,
  );
  const cocktailSimilarity = calculateTokenSimilarity(
    tokens,
    cocktailKeywords,
    inputText,
  );
  const liquorTypeSimilarity = calculateTokenSimilarity(
    tokens,
    liquorTypeKeywords,
    inputText,
  );

  context.isRestaurant = restaurantSimilarity > 0.8;
  context.isCocktail = cocktailSimilarity >= 0.5;
  context.isLiquorType = liquorTypeSimilarity > 0.8;

  return context;
}

function calculateTokenSimilarity(
  tokens: string[],
  keywords: string[],
  input: string,
): number {
  let maxSimilarity = 0;

  keywords.forEach((keyword) => {
    tokens.forEach((token) => {
      const similarity = calculateSimilarity(token, keyword);
      if (similarity > maxSimilarity) {
        maxSimilarity = similarity;
      }
    });

    // Check entire phrase as well
    const similarity = calculateSimilarity(input, keyword);
    if (similarity > maxSimilarity) {
      maxSimilarity = similarity;
    }
  });

  return maxSimilarity;
}

function calculateSimilarity(str1: string, str2: string): number {
  if (!str1 || !str2) return 0;

  const str1Upper = str1.toUpperCase();
  const str2Upper = str2.toUpperCase();

  const distance = levenshteinDistance(str1Upper, str2Upper);
  // Calculate similarity (1 - normalized distance)
  return 1 - distance / Math.max(str1.length, str2.length);
}

export function generateQuery(inputText: string): any {
  const context = determineQueryContext(inputText);

  if (context.isRestaurant) {
    return { name: { $regex: inputText, $options: 'i' } };
  } else if (context.isCocktail) {
    return { 'menu_items.name': { $regex: inputText, $options: 'i' } };
  } else if (context.isLiquorType) {
    return { 'menu_items.liquor': { $in: [inputText.toLowerCase()] } };
  } else {
    return { $text: { $search: inputText } };
  }
}
