import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu, MenuDocument } from './menu.schema';
import * as dotenv from 'dotenv';
import * as mongoose from 'mongoose';

@Injectable()
export class MenuService {
  constructor(@InjectModel(Menu.name) private menuModel: Model<MenuDocument>) {}

  async findOne(): Promise<Menu> {
    return this.menuModel.findOne().exec();
  }

  async getMenusByName(name: string): Promise<Menu[]> {
    return this.menuModel.find({ name: { $regex: name, $options: 'i' } }).exec();
  }
}