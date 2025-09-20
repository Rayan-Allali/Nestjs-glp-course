import { PipeTransform, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';

@Injectable()
export class ConvertToObjectId implements PipeTransform {
  transform(value:string) {
      new Types.ObjectId(value.trim())
  }
}
