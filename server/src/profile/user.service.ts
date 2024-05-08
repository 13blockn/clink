// user.service.ts

import { Injectable } from '@nestjs/common';
import { Profile, Stats, Post } from '../../../shared/profile-types';
import { MenuItemShared } from '../../../shared/types';
import jwt from 'jsonwebtoken';
import { User, UserSchema } from 'src/db/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async getUserProfile(): Promise<Profile> {
    const profilePhoto = './profile_photo_sm.jpeg'; // Fetch profile photo URL from the database, but hardcoded for now
    const username = 'Frito';
    const fullName = 'Nate Block';
    return { profilePhoto, username, fullName };
  }

  async getUserStats(): Promise<Stats> {
    const followers = 10;
    const following = 24;
    const posts = 95;
    return { followers, following, posts };
  }

  async getPreviousPosts(): Promise<Post[]> {
    return [
      {
        id: 0,
        item: { name: 'French 75' } as any as MenuItemShared,
        restaurant: 'Mon Ami Gabi',
        review:
          'Very long description. Very long description. Very long description. Very long description. Very long description. Very long description. Very long description. Very long description. Very long description. Very long description. Very long description. Very long description. ',
        rating: 3,
      },
      {
        id: 0,
        item: { name: 'Espresso Martini' } as any as MenuItemShared,
        restaurant: "Dom's Kitchen and Market",
        review: 'My favorite espresso martini',
        rating: 5,
      },
    ];
  }

  async getFollowing(): Promise<any[]> {
    const followingList = [];
    for (let i = 0; i < 4; i++) {
      followingList.push({
        userProfile: await this.getUserProfile(),
        userStats: await this.getUserStats(),
      });
    }

    return followingList;
  }

  decodeAuthToken = (
    token: string,
  ): { user_id: string; username: string; fullName: string } | null => {
    try {
      const decodedToken = jwt.verify(token, process.env.AUTH0_SECRET_KEY) as {
        sub: string;
        username: string;
        name: string;
      };
      return {
        user_id: decodedToken.sub,
        username: decodedToken.username,
        fullName: decodedToken.name,
      };
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  };

  async register(token: string) {
    const userData = this.decodeAuthToken(token);
    if (!userData) {
      console.error('Invalid token');
      return;
    }

    try {
      const existingUser = await this.userModel.findOne({
        user_id: userData.user_id,
      });

      if (existingUser) {
        // Update user if exists
        existingUser.username = userData.username;
        existingUser.fullName = userData.fullName;
        await existingUser.save();
        console.log('User updated:', existingUser);
      } else {
        // Create new user if doesn't exist
        const newUser = new User(userData);
        await newUser.save();
        console.log('New user created:', newUser);
      }
    } catch (error) {
      console.error('Error creating or updating user:', error);
    }
  }
}
