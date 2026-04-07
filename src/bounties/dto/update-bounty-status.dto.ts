import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { BountyStatus } from '../entities/bounty.entity';

export class UpdateBountyStatusDto {
    @IsEnum(BountyStatus)
    @IsNotEmpty()
    status: BountyStatus;

    @IsString()
    @IsOptional()
    reason?: string;
}