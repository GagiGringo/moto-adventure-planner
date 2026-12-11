import { ApiProperty } from '@nestjs/swagger';

export class CreateRouteDto {
  @ApiProperty({
    example: 'Stara Planina Adventure',
  })
  name: string;

  @ApiProperty({
    example: 320,
  })
  distance: number;

  @ApiProperty({
    example: '6h 20m',
  })
  duration: string;

  @ApiProperty({
    example: 9.8,
  })
  rating: number;

  @ApiProperty({
    example: 'mountain',
  })
  category: string;

  @ApiProperty({
    example: 'Kraljevo',
  })
  startLocation: string;
}