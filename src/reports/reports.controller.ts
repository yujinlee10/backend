import { Body, Controller, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ReportsService } from './reports.service';
import {Post, Get, Patch, Delete} from '@nestjs/common';
import { CreateReportsDto } from './dto/create-reports.dto';
import { UpdateReportsDto } from './dto/update-reports.dto';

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
    findAll() {}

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
    updateStatus() {}

    @Patch(':id/severity')
    updateSeverity() {}

    @Delete(':id')
    remove(@Param('id') id: number) {
        return this.reportsService.remove(id);
    }
}
