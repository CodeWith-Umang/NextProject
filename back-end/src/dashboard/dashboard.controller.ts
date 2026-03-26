import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('stats')
    async getStats(
        @Query('userId') userId: string,
        @Query('year') year: string,
    ) {
        const y = year ? parseInt(year) : new Date().getFullYear();
        const u = parseInt(userId);
        return this.dashboardService.getStats(u, y);
    }
}
