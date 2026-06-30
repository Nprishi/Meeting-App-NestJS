import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { JwtService } from '@nestjs/jwt';

@Module({
  providers: [AuthService, JwtStrategy, JwtService],
  controllers: [AuthController],
  imports: [UsersModule, PassportModule.register({ defaultStrategy: 'jwt' })],
})
export class AuthModule {}
