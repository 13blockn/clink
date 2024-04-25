import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Post } from '../../../shared/profile-types';

@Schema({ collection: 'users' })
export class User extends Document {
  @Prop()
  profilePhoto: string;

  @Prop()
  username: string;

  @Prop()
  email: string;

  @Prop()
  fullName: string;

  @Prop()
  followers: number;

  @Prop()
  following: number;

  @Prop()
  posts: number;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Post' }] })
  previousPosts: Post[];
}

export const UserSchema = SchemaFactory.createForClass(User);
