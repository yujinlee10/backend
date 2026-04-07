import { Injectable } from '@nestjs/common';
import { CreateReportsDto } from './dto/create-report.dto';
import { Report, ReportSeverity, ReportStatus } from './entities/report.entity';
import { UpdateReportsDto } from './dto/update-report.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { UpdateSeverityDto } from './dto/update-severity.dto';

@Injectable()
export class ReportsService {
    private readonly reports: Report[] = [];
    private nextId: number = 1;

    constructor() {}

    async create(createReportsDto: CreateReportsDto) {
        const report = new Report(
            this.nextId++,
            createReportsDto.title,
            createReportsDto.content,
            createReportsDto.category,
            ReportStatus.OPEN,
            ReportSeverity.LOW,
            createReportsDto.userId,
            [],
            [],
            new Date(),
            new Date()
        );
        this.reports.push(report);
        return report;
    }

    findAll(): Report[] {
        return [...this.reports];
    }

    findByUserId(userId: number): Report[] {
        return this.reports.filter(report => report.userId === userId);
    }

    findOne(id: number) {
        return this.reports.find(report => report.id === id);
    }

    update(id: number, updateReportsDto: UpdateReportsDto) {
        const report = this.findOne(id);
        if (!report) {
            throw new Error('Report not found');
        }

        if (report.userId !== updateReportsDto.userId) {
            throw new Error('Unauthorized');
        }

        report.title = updateReportsDto.title ?? report.title;
        report.content = updateReportsDto.content ?? report.content;
        report.category = updateReportsDto.category ?? report.category;
        report.updatedAt = new Date();
        return report;
    }

    updateStatus(id: number, updateStatusDto: UpdateStatusDto): Report {
        const report = this.findOne(id);
        if (!report) {
            throw new Error('Report not found');
        }
        report.status = updateStatusDto.status;
        report.updatedAt = new Date();
        return report;
    }

    updateSeverity(id: number, updateSeverityDto: UpdateSeverityDto): Report {
        const report = this.findOne(id);
        if (!report) {
            throw new Error('Report not found');
        }
        report.severity = updateSeverityDto.severity;
        report.updatedAt = new Date();
        return report;
    }

    remove(id: number) {
        const index = this.reports.findIndex(report => report.id === id);
        if (index === -1) {
            throw new Error('Report not found');
        }

        this.reports.splice(index, 1);
    }
}