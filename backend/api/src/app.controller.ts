import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHome() {
    return {
      app: 'Moto Adventure Planner',
      version: '1.0.0',
      status: 'running',
    };
  }

  @Get('api/health')
  getHealth() {
    return {
      status: 'ok',
      app: 'Moto Adventure Planner',
    };
  }

  @Get('api/routes')
  getRoutes() {
    return [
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
  }
}