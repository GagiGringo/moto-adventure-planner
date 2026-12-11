import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { RoutesService } from './routes.service.js';
import { CreateRouteDto } from './dto/create-route.dto.js';
import { ApiTags, ApiBody } from '@nestjs/swagger';


@ApiTags('Routes')
@Controller('api/routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Get()
  async getRoutes() {
    return this.routesService.getRoutes();
  }

  @Get(':id')
  async getRouteById(@Param('id') id: string) {
    return this.routesService.getRouteById(Number(id));
  }

  @Post()
  @ApiBody({ type: CreateRouteDto })
  async createRoute(@Body() route: CreateRouteDto) {
    return this.routesService.createRoute(route);
  }
  @Delete(':id')
async deleteRoute(@Param('id') id: string) {
  return this.routesService.deleteRoute(Number(id));
}
}