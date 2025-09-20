import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  InternalServerErrorException,
  Ip,
  NotFoundException,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  Request,
  Session,
  UnauthorizedException,
} from '@nestjs/common';
import { AppService } from './app.service';

@Controller()

export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  // @HttpCode(202)
  getHello() {
    this.appService.getHello()
    return {
      value: 'hi',
    };
  }

  @Post()
  createRessource(@Body() body:any,@Ip() req) {

    if(!body){
      return new InternalServerErrorException('missing body')
    }
    return body
  }

  @Get(':id/:userId')
  getByid(@Param('id') id: string,@Query('createdAt') createdAt:number) {
    return id;
  }
}