import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

@Schema({ collection: 'users' })
export class User extends Document {
  @Prop({ required: true, default: () => uuidv4() }) // Default value is a generated UUID
  profileId: string;

  @Prop({ required: true })
  auth0_user_id: string;

  @Prop({ required: false })
  username: string;

  @Prop({ required: false })
  fullName: string;

  // @Prop()
  // reviewIds: string[];

  // Friends list?
}

export const UserSchema = SchemaFactory.createForClass(User);
