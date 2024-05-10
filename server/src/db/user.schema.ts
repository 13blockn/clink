import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

@Schema({ collection: 'users' })
export class User extends Document {
  @Prop({ required: true, default: () => uuidv4() })
  profileId: string;

  @Prop({ required: true })
  auth0_user_id: string;

  @Prop({ required: false })
  username: string;

  @Prop({ required: false })
  fullName: string;

  @Prop({ required: false })
  avatar: string;

  @Prop({ required: false })
  displayName: string;

  @Prop()
  reviewIds: string[];

  @Prop()
  followers: string[];

  @Prop()
  following: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);
