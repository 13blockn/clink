import { Controller, Get, Param, Post, Req } from '@nestjs/common';
import { UserService } from './user.service';
import {
  Post as UserPost,
  Profile,
  Stats,
} from '../../../shared/profile-types';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('user')
@ApiBearerAuth()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile/:id')
  async getUserProfile(@Param('id') userId: string): Promise<Profile> {
    console.log('getUserProfile');
    return await this.userService.getUserProfile(userId);
  }

  @Get('stats')
  async getUserStats(): Promise<Stats> {
    console.log('getStats');
    return this.userService.getUserStats();
  }

  @Get('posts')
  async getPreviousPosts(): Promise<UserPost[]> {
    return this.userService.getPreviousPosts();
  }

  @Get('following')
  async getFollowingList(): Promise<any[]> {
    return this.userService.getFollowing();
  }

  @Post('register')
  async register(@Req() req: any): Promise<any> {
    const userId = req.user.userId; // Access user ID from the request object
    console.log(`register: ${userId}`);
    const authToken = req.headers['authorization'].split(' ')[1];
    await this.userService.register(authToken);
  }
}
