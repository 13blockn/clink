import { Controller, Get, Post as NestJsPost } from '@nestjs/common';
import { UserService } from './user.service';
import { Post, Profile, Stats } from '../../../shared/profile-types';
import { AuthService } from 'src/auth/auth.service';
import { User } from 'src/db/profile.schema';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService, private readonly authService: AuthService) {}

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

  @NestJsPost('enroll')
  async enroll(): Promise<User> {
    /*
    // Example response for google auth login
{
  "sub": "google-oauth2|108826989546602971395",
  "given_name": "Nate",
  "family_name": "Block",
  "nickname": "13blockn",
  "name": "Nate Block",
  "picture": "https://lh3.googleusercontent.com/a/ACg8ocJdnFmF-khLrGNroTzcqQFen8Lf7T1L3wl3kjxV1SQ5eGo4SQw=s96-c",
  "locale": "en",
  "updated_at": "2024-04-24T02:44:49.441Z"
}
*/
    const auth0Profile = {
      sub: 'foo',
      email: '13blockn@gmail.com',
      name: 'Nate Block'
    }
    return await this.authService.createUserFromAuth0Profile(auth0Profile);
  }
}
