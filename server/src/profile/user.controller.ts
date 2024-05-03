import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';
import { Post, Profile, Stats } from '../../../shared/profile-types';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  async getUserProfile(): Promise<Profile> {
    console.log('getUserProfile');
    return await this.userService.getUserProfile();
  }

  @Get('stats')
  async getUserStats(): Promise<Stats> {
    console.log('getStats');
    return this.userService.getUserStats();
  }

  @Get('posts')
  async getPreviousPosts(): Promise<Post[]> {
    return this.userService.getPreviousPosts();
  }

  @Get('following')
  async getFollowingList(): Promise<any[]> {
    return this.userService.getFollowing();
  }
}
