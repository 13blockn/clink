// user.service.ts

import { Injectable } from '@nestjs/common';
import { Profile, Stats, Post } from '../../../shared/profile-types';
import { User } from 'src/db/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import axios from 'axios';
import { MenuService } from 'src/db/menu.service';
import { MenuItemReview } from 'src/db/review.schema';
import { UpdateProfileDto } from './types';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private readonly menuService: MenuService,
  ) {}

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
    try {
      const user: User = await this.getUser(profileId);
      return {
        profilePhoto: user.avatar,
        username: user.username,
        fullName: user.fullName,
        displayName: user.displayName,
      };
    } catch {
      console.error('Unable to find profile, returning default');
      const username = 'Frito';
      const fullName = 'Nate Block';
      const displayName = 'Pepe Frito';
      const profilePhoto = '/src/assets/avatars/dog.jpeg';
      return { profilePhoto, username, fullName, displayName };
    }
  }

  async updateProfile(
    profileId: string,
    profileData: UpdateProfileDto,
  ): Promise<Profile> {
    try {
      const user: User = await this.getUser(profileId);

      if (profileData.displayName) {
        console.log('updating display name');
        user.displayName = profileData.displayName;
      }

      if (profileData.avatar) {
        console.log('updating avatar');
        user.avatar = profileData.avatar;
      }

      console.log(user);
      const updatedUser = await user.save();

      return {
        profilePhoto: updatedUser.avatar,
        username: updatedUser.username,
        fullName: updatedUser.fullName,
        displayName: updatedUser.displayName,
      };
    } catch (error) {
      console.error('Failed to update profile');
      throw error;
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

  async getPreviousPosts(profileId: string): Promise<Post[]> {
    try {
      const user: User = await this.getUser(profileId);

      const reviews: Post[] = [];
      for (const association of user.reviewIds) {
        const menuItemReview: MenuItemReview = await this.menuService.getReview(
          association.menuItemReviewId,
        );
        const review = menuItemReview.reviews.find(
          (review) => review.id === association.reviewId,
        );

        reviews.push({
          id: review.id,
          item: menuItemReview.name,
          restaurant: menuItemReview.restaurant,
          review: review.reviewText,
          rating: review.starRating,
        });
      }
      return reviews;
    } catch (err) {
      console.error(`Failed to get previous posts`, err);
      throw err;
    }
  }

  async getFollowing(profileId: string): Promise<any[]> {
    try {
      const user: User = await this.getUser(profileId);

      const follows = [];
      for (const followId of user.following) {
        follows.push({
          userProfile: await this.getUserProfile(followId),
          userStats: await this.getUserStats(followId),
        });
      }

      return follows;
    } catch (error) {
      console.error('unable to retrieve following list', profileId);
      throw error;
    }
  }

  async register(token: string): Promise<string> {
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
        // Don't update user for now, this gets called on every login
        // existingUser.username = userData.nickname;
        // existingUser.fullName = userData.name;
        // await existingUser.save();
        // console.log('User updated:', existingUser);

        return existingUser.profileId;
      } else {
        // Create new user if doesn't exist
        const newUser: User = new this.userModel({
          auth0_user_id: userData.sub,
          username: userData.nickname,
          fullName: userData.name,
          avatar: '/src/assets/avatars/dog.jpeg',
        });
        await newUser.save();
        console.log('New user created:', newUser);
        return newUser.profileId;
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
