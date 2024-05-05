import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MenuDocument = Menu & Document;

@Schema()
export class MenuItem {
  // This might be a little hacky, be wary to use ID much
  @Prop({ type: Types.ObjectId, required: true })
  _id: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  cost: string;

  @Prop({
    type: [String],
    enum: [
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
      'sparkling wine',
    ],
  })
  liquor: string[];

  @Prop({
    type: [String],
    enum: ['cocktail', 'beer', 'wine', 'non-alcoholic'],
    name: 'beverage-type',
  })
  beverageType: string[];

  @Prop({ required: false, name: 'cocktail-category' })
  cocktailCategory: string;

  @Prop({ required: false, name: 'review-id' })
  reviewId: string;
}

@Schema({ collection: 'menus' })
export class Menu {
  // This is a BSON representation of a string, but can use it like a string on the .ts code
  @Prop({ type: Types.ObjectId, required: true })
  _id: Types.ObjectId;

  @Prop({ type: [MenuItem], required: true })
  menu_items: MenuItem[];

  @Prop({ required: true })
  url: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  model: string;

  @Prop({ name: 'pre-processor-type' })
  preProcessorType: string;

  @Prop({ name: 'pre-preprocessor-descriptor' })
  prePreprocessorDescriptor: string;
}

export const MenuItemSchema = SchemaFactory.createForClass(MenuItem);
export const MenuSchema = SchemaFactory.createForClass(Menu);
