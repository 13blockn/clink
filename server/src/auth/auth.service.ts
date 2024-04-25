import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../db/profile.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  async createUserFromAuth0Profile(auth0Profile: any): Promise<User> {
    const { sub, email, name } = auth0Profile;

    let user = await this.userModel.findOne({ username: sub }).exec();

    if (!user) {
      user = new this.userModel({
        username: sub,
        email,
        fullName: name,
      });
    } else {
      user.email = email;
      user.fullName = name;
    }

    return user.save();
  }
}
