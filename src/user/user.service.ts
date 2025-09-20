import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserDocument, UserSchema } from 'src/schema/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ObjectId } from 'mongoose';

import * as bcrypt from 'bcrypt';
@Injectable()
export class UserService {
    constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}
   async create(createUserDto: CreateUserDto): Promise<UserDocument> {

   const checkEmail= await this.userModel.findOne({email:createUserDto.email})
    if(checkEmail)  throw new BadRequestException('user with this email exists')
  const saltRounds = 10; 
  const hashedPassword = await bcrypt.hash(createUserDto.password, saltRounds);

  const newUser = new this.userModel({
    email: createUserDto.email,
    password: hashedPassword,
  });
    return newUser.save();
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email });
  }

    async findById(_id:ObjectId): Promise<User | null> {
    return this.userModel.findById(_id);
  }
}
