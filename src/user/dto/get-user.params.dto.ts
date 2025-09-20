import { IsEmail, IsMongoId, IsString } from 'class-validator';

export class UserIdDto {
    @IsMongoId()
  userId:string
}
