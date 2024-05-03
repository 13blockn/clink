// user.service.ts

import { Injectable } from '@nestjs/common';
import { Profile, Stats, Post } from '../../../shared/profile-types';
import { MenuItemShared } from '../../../shared/types';

@Injectable()
export class UserService {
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
}
