import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {  ConvertToObjectId } from 'src/pipes/convertToNumber.pipe';
import { UserIdDto } from './dto/get-user.params.dto';
import { ObjectId } from 'mongoose';

@Controller('user')
@UsePipes()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()

  async create(@Body()  createUserDto: CreateUserDto) {
    
    return await this.userService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  // @Get(':id')
  // findOne(@Param('id',new ConvertToObjectId()) id: ObjectId) {
  //   return this.userService.findById(id);
  // }

}
