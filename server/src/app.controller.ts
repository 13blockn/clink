import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AppService } from './app.service';
import {
  MenuItemReviewShared,
  MenuItemWithRestaurantShared,
  RestuarantDetailsDto,
} from 'clink/shared/types';
import { PostReviewDto } from './models/app.dto';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/menus')
  @ApiOperation({ summary: 'Get a single menu via restaurant name' })
  @ApiResponse({ status: 200, description: 'A single menu object' })
  async getMenusByName(
    @Query('name') name: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    console.log(`GetMenusByName ${name}`);
    return await this.appService.getMenusByName(name);
  }

  @Get('/menus/cocktail')
  @ApiOperation({
    summary:
      'This is the main search method in the app. It will return cocktails or restaurants depending on the input',
  })
  @ApiParam({ name: 'input', description: 'Anything!' })
  @ApiResponse({ status: 200, description: 'A list of relevant menu subsets' })
  async getMenuItemsByCocktail(
    @Query('input') query: string,
  ): Promise<MenuItemWithRestaurantShared[]> {
    console.log(`GetMenuItemsByCocktail ${query}`);
    return await this.appService.getRestaurantsByCocktail(query);
  }

  @Get('/restaurant/:id')
  @ApiOperation({ summary: 'Get restaurant details by ID' })
  @ApiParam({ name: 'id', description: 'Restaurant ID' })
  @ApiResponse({
    status: 200,
    description: 'Restaurant details. See MenuShared',
  })
  async getRestaurantDetails(
    @Param('id') menuId: string,
  ): Promise<RestuarantDetailsDto> {
    console.log('GetRestaurantDetails');
    return await this.appService.getRestaurantDetails(menuId);
  }

  @Get('/review/:id')
  @ApiOperation({ summary: 'Get menu item details by ID' })
  @ApiParam({ name: 'itemId', description: 'Review ID' })
  @ApiResponse({
    status: 200,
    description: 'Menu Item details. See MenuShared',
  })
  @ApiBearerAuth()
  async getItemDetails(
    @Param('id') itemId: string,
  ): Promise<MenuItemReviewShared> {
    console.log(`GetItemDetails ${itemId}`);
    return await this.appService.getItemDetails(itemId);
  }

  @Post('/review/:id')
  @ApiParam({
    name: 'id',
    description: 'ID of the restaurant to review',
    type: 'string',
  })
  @ApiBody({ description: 'Review data', type: PostReviewDto })
  @ApiResponse({ status: 200, description: 'Review submitted successfully' })
  @ApiResponse({ status: 400, description: 'Bad request, invalid input data' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  @ApiBearerAuth()
  async submitReview(
    @Param('id') id: string,
    @Body() reviewData: PostReviewDto,
  ) {
    try {
      console.log(`Post Review ${id}`, reviewData);
      const { profileId, reviewText, starRating } = reviewData;

      await this.appService.postReview(id, profileId, reviewText, starRating);
      return { message: 'Review submitted successfully' };
    } catch (error) {
      console.error('Error submitting review:', error);
      throw new InternalServerErrorException('Internal server error');
    }
  }
}
