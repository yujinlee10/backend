import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { BountiesService } from './bounties.service';
import { CreateBountyDto } from './dto/create-bounty.dto';
import { UpdateBountyStatusDto } from './dto/update-bounty-status.dto';

@Controller('bounties')
export class BountiesController {
    constructor(private readonly bountiesService: BountiesService) {}

    @Post()
    create(@Body() createBountyDto: CreateBountyDto) {
        return this.bountiesService.create(createBountyDto);
    }

    @Get()
    findAll() {
        return this.bountiesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.bountiesService.findOne(id);
    }

    @Patch(':id/status')
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateBountyStatusDto: UpdateBountyStatusDto,
    ) {
        return this.bountiesService.updateStatus(id, updateBountyStatusDto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.bountiesService.remove(id);
    }
}