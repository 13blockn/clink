// user.service.ts

import { Injectable } from '@nestjs/common';
import { Profile, Stats, Post } from '../../../shared/profile-types';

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
        content: 'My first post',
      },
      {
        id: 1,
        content: 'My second post',
      },
    ];
  }
}
