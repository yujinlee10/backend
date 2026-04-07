import { Body, Controller, Param, ParseIntPipe, Query, Post, Get, Patch, Delete } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { CreateReportsDto } from './dto/create-report.dto';
import { UpdateReportsDto } from './dto/update-report.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { UpdateSeverityDto } from './dto/update-severity.dto';

@Controller('reports')
export class ReportsController {
    constructor(
        private readonly reportsService: ReportsService,
    ) {}
    
    @Post()
    create(@Body() createReportsDto: CreateReportsDto) {
        return this.reportsService.create(createReportsDto);
    }

    @Get()
    findAll() {
        return this.reportsService.findAll(); // 비어있던 알맹이 채움
    }

    @Get('my')
    findMyReports(@Query('userId', ParseIntPipe) userId: number) {
        return this.reportsService.findByUserId(userId);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.reportsService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateReportsDto: UpdateReportsDto) {
        return this.reportsService.update(id, updateReportsDto);
    }

    @Patch(':id/status')
    updateStatus(@Param('id', ParseIntPipe) id: number, @Body() updateStatusDto: UpdateStatusDto) {
        return this.reportsService.updateStatus(id, updateStatusDto); // 비어있던 알맹이 채움
    }

    @Patch(':id/severity')
    updateSeverity(@Param('id', ParseIntPipe) id: number, @Body() updateSeverityDto: UpdateSeverityDto) {
        return this.reportsService.updateSeverity(id, updateSeverityDto); // 비어있던 알맹이 채움
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.reportsService.remove(id);
    }
}