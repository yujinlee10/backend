import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateBountyDto {
    @IsNumber()
    @IsNotEmpty()
    reportId: number;

    @IsNumber()
    @Min(1, { message: '포상금은 1원 이상이어야 합니다.'})
    @IsNotEmpty()
    amount: number;

    @IsString()
    @IsNotEmpty()
    reason: string;
}