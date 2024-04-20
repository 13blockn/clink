import { Injectable } from '@nestjs/common';
import { MenuService } from './db/menu.service';
import { MenuShared, MenuItemWithRestaurantShared } from '../../shared/types';
import OpenAI from 'openai';
import { LiquorType } from './types/liquors';

@Injectable()
export class AppService {
  constructor(private readonly menuService: MenuService) {}

  async getMenu(): Promise<MenuShared> {
    return this.menuService.findOne();
  }

  async getHello(): Promise<string> {
    //const menu = await this.getMenu();
    //console.log(menu);
    return 'Welcome to Clink!';
  }

  async getMenusByName(name: string): Promise<MenuShared[]> {
    return await this.menuService.getMenusByName(name);
  }

  // Start simple. Assume liquor input, return resturants that have said liquor + the specific drinks of that liquor type
  async getRestaurantsByQuery(
    query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    const liquor: LiquorType = query as LiquorType;
    if (!liquor) {
      throw new Error(`Liquor type not recognized: ${query}`);
    }

    return await this.menuService.getCocktails(liquor);
  }

  // Eventually use LLM to more flexibly process the input
  /*
  private async inerpretQuery(query: string): Promise<string[]> {

    const openai = new OpenAI();

    const completion = await openai.chat.completions.create({
      messages: [{ role: "system", content: "You are a helpful assistant." }],
      model: "gpt-3.5-turbo",
    });
    // "liquor": ["vodka", "tequila", "rum", "gin", "whiskey", "sake", "wine", "beer", "cognac", "cider", "prosecco", "liqueur", "champagne", "sparkling wine"],
  
    console.log(completion.choices[0]);
    return ['foo'];
    
  }*/
}
