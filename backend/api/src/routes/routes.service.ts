import { Injectable } from '@nestjs/common';
import { Route } from './models/route.model.js';

@Injectable()
export class RoutesService {
  private routes: Route[] = [
    {
      id: 1,
      name: 'Golija Adventure',
      distance: 240,
      duration: '4h 30m',
      rating: 9.4,
    },
    {
      id: 2,
      name: 'Tara Explorer',
      distance: 280,
      duration: '5h 10m',
      rating: 9.7,
    },
    {
      id: 3,
      name: 'Kopaonik Twisties',
      distance: 210,
      duration: '3h 50m',
      rating: 9.1,
    },
  ];

  getRoutes(): Route[] {
    return this.routes;
  }

  getRouteById(id: number): Route | undefined {
    return this.routes.find((route) => route.id === id);
  }
}