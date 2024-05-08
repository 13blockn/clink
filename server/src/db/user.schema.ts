import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'users' })
export class User extends Document {
  @Prop({ required: true })
  user_id: string;

  @Prop({ required: false })
  username: string;

  @Prop({ required: false })
  fullName: string;

  // @Prop()
  // reviewIds: string[];

  // Friends list?
}

export const UserSchema = SchemaFactory.createForClass(User);
