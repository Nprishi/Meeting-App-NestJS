import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @IsEmail()
  @ApiProperty({ description: 'The email of the user' })
  email?: string;

  @IsString()
  @ApiProperty({ description: 'The password of the user' })
  password?: string;
}
