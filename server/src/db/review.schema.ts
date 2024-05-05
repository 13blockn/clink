import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Review extends Document {
  @Prop({ required: true })
  reviewerUsername: string;

  @Prop({ required: true })
  dateReviewed: Date;

  @Prop({ required: true })
  reviewText: string;

  @Prop({ required: true })
  starRating: number;

  @Prop()
  photoUrl: string;
}

@Schema({ collection: 'reviews' })
export class MenuItemReview extends Document {
  // @Prop({ type: Types.ObjectId, required: true })
  // _id: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  restaurant: string;

  @Prop()
  description: string;

  @Prop({ default: 0 })
  numberOfReviews: number;

  @Prop({ default: 0 })
  averageRating: number;

  @Prop({ type: [Review] })
  reviews: Review[];
}

export const ReviewSchema = SchemaFactory.createForClass(Review);
export const MenuItemReviewSchema =
  SchemaFactory.createForClass(MenuItemReview);
