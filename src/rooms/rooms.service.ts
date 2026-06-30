import { Injectable } from '@nestjs/common';

export interface Room {
  id: number;
  name: string;
  description: string;
  capacity: number;
  location: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class RoomsService {
  getRooms(): Room[] {
    return [
      {
        id: 1,
        name: 'Room 1',
        description: 'Room 1 description',
        capacity: 10,
        location: 'Room 1 location',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }
}
