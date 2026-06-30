import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
  @ApiProperty({ description: 'The access token of the user' })
  access_token: string = '';

  @ApiProperty({ description: 'The email of the user' })
  user: string = '';
}
