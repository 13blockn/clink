// user.service.ts

import { Injectable } from '@nestjs/common';
import { Profile, Stats, Post } from '../../../shared/profile-types';
import { MenuItemShared } from '../../../shared/types';
import jwt from 'jsonwebtoken';
import { User, UserSchema } from 'src/db/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import axios from 'axios';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  private async getUser(profileId: string) {
    const user: User = await this.userModel.findOne({
      profileId,
    });

    if (!user) {
      throw new Error('No user found');
    }

    return user;
  }
  async getUserProfile(profileId: string): Promise<Profile> {
    const profilePhoto = 'src/assets/avatars/dog.jpeg'; // Fetch profile photo URL from the database, but hardcoded for now

    try {
      const user: User = await this.getUser(profileId);
      return {
        profilePhoto,
        username: user.username,
        fullName: user.fullName,
        displayName: user.displayName,
      };
    } catch {
      console.error('Unable to find profile, returning default');
      const username = 'Frito';
      const fullName = 'Nate Block';
      const displayName = 'Pepe Frito';
      return { profilePhoto, username, fullName, displayName };
    }
  }

  async getUserStats(profileId: string): Promise<Stats> {
    try {
      const user: User = await this.getUser(profileId);

      return {
        followers: user.followers.length,
        following: user.following.length,
        posts: user.reviewIds.length,
      };
    } catch (error) {
      console.error(`Unable to retrieve user stats ${profileId}`, error);
      throw error;
    }
  }

  // TODO: Retrieve reviews from menu service
  async getPreviousPosts(profileId: string): Promise<Post[]> {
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

  async getFollowing(profileId: string): Promise<any[]> {
    const followingList = [];
    for (let i = 0; i < 4; i++) {
      followingList.push({
        userProfile: await this.getUserProfile(profileId),
        userStats: await this.getUserStats(profileId),
      });
    }

    return followingList;
  }

  async register(token: string) {
    const response = await axios.get(
      `https://${process.env.AUTH0_DOMAIN}/userinfo`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    const userData = response.data;
    console.log(response.data);
    if (!userData) {
      console.error('Invalid token');
      return;
    }

    try {
      const existingUser = await this.userModel.findOne({
        auth0_user_id: userData.sub,
      });

      if (existingUser) {
        // Update user if exists
        existingUser.username = userData.nickname;
        existingUser.fullName = userData.name;
        await existingUser.save();
        console.log('User updated:', existingUser);
      } else {
        // Create new user if doesn't exist
        // Actual values are pretty meh from token. Need a better solution for registering that's not direct API
        const newUser: User = new this.userModel({
          user_id: userData.sub,
          username: userData.nickname,
          fullName: userData.name,
        });
        await newUser.save();
        console.log('New user created:', newUser);
      }
    } catch (error) {
      console.error('Error creating or updating user:', error);
    }
  }

  // Long term, this probably wants to be returned as part of the login API.
  // Not fully sure how that would work when Auth0 login actually happens on frontend.
  async getUserId(userId: string): Promise<string> {
    try {
      const existingUser: User = await this.userModel.findOne({
        auth0_user_id: userId,
      });
      return existingUser.profileId;
    } catch (error) {
      console.error(`Unable to find clink user ${userId}`, error);
      throw error;
    }
  }
}
