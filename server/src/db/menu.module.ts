import { Module } from '@nestjs/common';
import { MenuService } from './menu.service';
import { Menu, MenuSchema } from './menu.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './profile.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Menu.name, schema: MenuSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  providers: [MenuService],
  exports: [
    MenuService,
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
})

// TODO: Rename to be more accurate
export class MenuModule {}
