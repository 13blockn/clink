import { Module } from "@nestjs/common";
import { MenuService } from "./menu.service";
import { Menu, MenuSchema } from "./menu.schema";
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Menu.name, schema: MenuSchema }]),
  ],
  providers: [MenuService],
  exports: [MenuService],
})
export class MenuModule {}
