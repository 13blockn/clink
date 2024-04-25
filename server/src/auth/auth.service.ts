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
    // Extract user information from the Auth0 profile
    const { sub, email, name } = auth0Profile;

    // Check if the user already exists in the MongoDB collection
    let user = await this.userModel.findOne({ username: sub }).exec();

    // If the user doesn't exist, create a new user document
    if (!user) {
      user = new this.userModel({
        username: sub,
        email,
        fullName: name,
        // Assign default values for other fields if needed
      });
    } else {
      // Update user information if necessary
      user.email = email;
      user.fullName = name;
    }

    // Save the user document to the MongoDB collection
    return user.save();
  }
}
