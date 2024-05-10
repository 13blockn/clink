import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { formatString } from '../../../shared/utils';

export type MenuDocument = Menu & Document;

const beverageTypeValidator = {
  validator: function (values: string[]) {
    const beverageTypes = ['cocktail', 'beer', 'wine', 'non-alcoholic'];
    return values.every((value) => {
      const lowercaseValue = value.toLowerCase();
      return beverageTypes.includes(lowercaseValue);
    });
  },
  message: (props: { value: any }) =>
    `${props.value} is not a valid beverage type.`,
};

const liquorValidator = {
  validator: function (values: string[]) {
    const liquorTypes = [
      'vodka',
      'tequila',
      'rum',
      'gin',
      'whiskey',
      'whisky',
      'sake',
      'wine',
      'beer',
      'cognac',
      'cider',
      'prosecco',
      'liqueur',
      'champagne',
      'sparkling wine',
      'non-alcoholic',
      'vermouth',
      'mezcal',
      'bourbon',
      'brandy',
      'scotch',
      'rye',
      'grappa',
      'moonshine',
      'aperol',
      'campari',
      'benedictine',
      'aquavit',
      'shochu',
    ];

    return values.every((value) => {
      const lowercaseValue = value.toLowerCase();
      return liquorTypes.includes(lowercaseValue);
    });
  },
  message: (props: { value: any }) =>
    `${props.value} is not a valid liquor type.`,
};
@Schema()
export class MenuItem {
  // This id isn't actually present on the object, I should eventually refactor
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
    validate: liquorValidator,
  })
  liquor: string[];

  @Prop({
    type: [String],
    validate: beverageTypeValidator,
    name: 'beverage-type',
  })
  beverageType: string[];

  @Prop({ required: false, name: 'cocktail-category' })
  cocktailCategory: string;

  @Prop({ required: false, name: 'review-id' }) // This is actually reviewId in the DB, ope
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
