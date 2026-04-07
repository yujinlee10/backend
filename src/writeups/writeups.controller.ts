import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { WriteupsService } from './writeups.service';
import { CreateWriteupDto } from './dto/create-writeup.dto';
import { UpdateWriteupDto } from './dto/update-writeup.dto';
import { LikeWriteupDto } from './dto/like-writeup.dto';
import { WriteupCategory } from './entities/writeup.entity';

@Controller('writeups')
export class WriteupsController {
    constructor(private readonly writeupsService: WriteupsService) {}

    @Post()
    create(@Body() createWriteupDto: CreateWriteupDto) {
        return this.writeupsService.create(createWriteupDto);
    }

    @Get()
    findAll(
        @Query('category') category?: WriteupCategory, 
        @Query('keyword') keyword?: string, 
    ) {
        return this.writeupsService.findAll(category, keyword);
    }

    @Get(':id') 
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.writeupsService.findOne(id);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateWriteupDto: UpdateWriteupDto, 
    ) {
        return this.writeupsService.update(id, updateWriteupDto);
    }

    @Delete(':id')
    remove(
        @Param('id', ParseIntPipe) id: number,
        @Query('author') author: string, 
    ) {
        return this.writeupsService.remove(id, author);
    }

    @Post(':id/like') 
    like(
        @Param('id', ParseIntPipe) id: number, 
        @Body() likeWriteupDto: LikeWriteupDto, 
    ) {
        return this.writeupsService.like(id, likeWriteupDto.author);
    }
}