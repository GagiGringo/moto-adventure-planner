import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RoutesController } from './routes.controller.js';
import { RoutesService } from './routes.service.js';
import { RouteEntity } from './entities/route.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([RouteEntity])],
  controllers: [RoutesController],
  providers: [RoutesService],
})
export class RoutesModule {}