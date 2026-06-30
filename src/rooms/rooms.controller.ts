import { Controller, Get, UseGuards } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { Room } from './rooms.service';
import { JwtAuthGuard } from '../auth/guards/auth.guard';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getRooms(): Room[] {
    return this.roomsService.getRooms();
  }
}
