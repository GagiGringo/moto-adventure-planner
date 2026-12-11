import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RouteEntity } from './entities/route.entity.js';
import { CreateRouteDto } from './dto/create-route.dto.js';

@Injectable()
export class RoutesService {
  constructor(
    @InjectRepository(RouteEntity)
    private routeRepository: Repository<RouteEntity>,
  ) {}

  async getRoutes() {
    return this.routeRepository.find();
  }

  async getRouteById(id: number) {
    return this.routeRepository.findOne({
      where: { id },
    });
  }

  async createRoute(route: CreateRouteDto) {
    const newRoute = this.routeRepository.create(route);

    return this.routeRepository.save(newRoute);
    
  }
  async deleteRoute(id: number) {
  return this.routeRepository.delete(id);
}
}
