import { Body, Controller, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { UserService } from './user.service';
import {
  Post as UserPost,
  Profile,
  Stats,
} from '../../../shared/profile-types';
import { ApiBearerAuth, ApiBody, ApiParam } from '@nestjs/swagger';
import { UpdateProfileDto } from './types';

@Controller('user')
@ApiBearerAuth()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile/:id')
  async getUserProfile(@Param('id') userId: string): Promise<Profile> {
    console.log('getUserProfile');
    return await this.userService.getUserProfile(userId);
  }

  @Patch('profile/:id')
  @ApiParam({
    name: 'id',
    description: 'profile ID',
    type: 'string',
  })
  @ApiBody({ description: 'Profile Data', type: UpdateProfileDto })
  async updateProfile(
    @Param('id') userId: string,
    @Body() profileData: UpdateProfileDto,
  ): Promise<Profile> {
    return await this.userService.updateProfile(userId, profileData);
  }

  @Get('stats/:id')
  async getUserStats(@Param('id') userId: string): Promise<Stats> {
    console.log('getStats');
    return this.userService.getUserStats(userId);
  }

  @Get('posts/:id')
  async getPreviousPosts(@Param('id') userId: string): Promise<UserPost[]> {
    return this.userService.getPreviousPosts(userId);
  }

  @Get('following/:id')
  async getFollowingList(@Param('id') userId: string): Promise<any[]> {
    return this.userService.getFollowing(userId);
  }

  @Post('register')
  async register(@Req() req: any): Promise<any> {
    const userId = req.user.userId; // Access user ID from the request object, not really using this
    const authToken = req.headers['authorization'].split(' ')[1];
    await this.userService.register(authToken);
  }

  @Get('/info')
  async getUserId(@Req() req: any): Promise<string> {
    const userId = req.user.userId;
    return await this.userService.getUserId(userId);
  }
}
