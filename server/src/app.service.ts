import { Injectable } from '@nestjs/common';
import { MenuService } from './db/menu.service';
import { Menu } from './db/menu.schema';

@Injectable()
export class AppService {
  constructor(private readonly menuService: MenuService) {}

  async getMenu(): Promise<Menu> {
    return this.menuService.findOne();
  }

  async getHello(): Promise<string> {
    return 'Hello World!';
  }
}
