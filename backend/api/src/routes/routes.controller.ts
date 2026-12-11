import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { RoutesService } from './routes.service.js';
import { CreateRouteDto } from './dto/create-route.dto.js';

@Controller('api/routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Get()
  getRoutes() {
    return this.routesService.getRoutes();
  }

  @Get(':id')
  getRouteById(@Param('id') id: string) {
    return this.routesService.getRouteById(Number(id));
  }

  @Post()
  createRoute(@Body() route: CreateRouteDto) {
    return {
      message: 'Route created',
      route,
    };
  }
}