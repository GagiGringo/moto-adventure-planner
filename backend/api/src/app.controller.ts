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
}