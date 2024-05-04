import { Module } from '@nestjs/common';
import { MenuService } from './menu.service';
import { Menu, MenuSchema } from './menu.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { MenuItemReview, MenuItemReviewSchema } from './review.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Menu.name, schema: MenuSchema },
      { name: MenuItemReview.name, schema: MenuItemReviewSchema },
    ]),
  ],
  providers: [MenuService],
  exports: [MenuService],
})
export class MenuModule {}
