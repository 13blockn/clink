import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu, MenuDocument } from './menu.schema';
import * as dotenv from 'dotenv';
import * as mongoose from 'mongoose';

@Injectable()
export class MenuService {
  constructor(@InjectModel(Menu.name) private menuModel: Model<MenuDocument>) {}

  // async getHello(): Promise<string> {
  //   dotenv.config();

  //   const connectionString = process.env.CONNECTION_STRING;
  //   try {
  //     const connection: mongoose.Connection = await mongoose.connect(connectionString);
  //     console.log('Connected to MongoDB');
  //   } catch (error) {
  //     console.error('Error connecting to MongoDB:', error);
  //   }

  //   return 'Hello World';
  // }

  async findOne(): Promise<Menu> {
    return this.menuModel.findOne().exec();
  }
}