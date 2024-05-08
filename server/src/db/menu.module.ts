import { Module } from '@nestjs/common';
import { MenuService } from './menu.service';
import { Menu, MenuSchema } from './menu.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { MenuItemReview, MenuItemReviewSchema } from './review.schema';
import { User, UserSchema } from './user.schema';

@Module({
  imports: [
    // I should be able to put this as export as well in order to InjectModel in other repos.
    MongooseModule.forFeature([
      { name: Menu.name, schema: MenuSchema },
      { name: MenuItemReview.name, schema: MenuItemReviewSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  providers: [MenuService],
  exports: [MenuService],
})
export class MenuModule {}
