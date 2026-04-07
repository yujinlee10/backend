import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Bounty, BountyStatus } from './entities/bounty.entity';
import { CreateBountyDto } from './dto/create-bounty.dto';
import { UpdateBountyStatusDto } from './dto/update-bounty-status.dto';

@Injectable()
export class BountiesService {
    private bounties: Bounty[] = [];
    private idCounter = 1;

    create(createBountyDto: CreateBountyDto): Bounty {
        const bounty: Bounty = {
            id: this.idCounter++,
            ...createBountyDto,
            status: BountyStatus.PENDING,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.bounties.push(bounty);
        return bounty;
    }

    findAll(): Bounty[] {
        return this.bounties;
    }

    findOne(id: number): Bounty {
        const bounty = this.bounties.find(b => b.id === id);
        if (!bounty) {
            throw new NotFoundException(`해당 id(${id})의 포상금 내역이 존재하지 않습니다.`);
        }
        return bounty;
    }

    updateStatus(id: number, updateBountyStatusDto: UpdateBountyStatusDto): Bounty {
        const bounty = this.findOne(id); // 존재하지 않으면 여기서 NotFoundException 발생

        // 비즈니스 로직 방어 코드: PAID 상태로 변경 시 reason 필수 확인
        if (updateBountyStatusDto.status === BountyStatus.PAID) {
            if (!updateBountyStatusDto.reason) {
                throw new BadRequestException('PAID(지급 완료) 상태로 변경 시 지급 사유(reason)를 반드시 입력해야 합니다.');
            }
        }

        bounty.status = updateBountyStatusDto.status;
        
        // 새로운 사유가 입력되었다면 기존 사유를 덮어씌움
        if (updateBountyStatusDto.reason) {
            bounty.reason = updateBountyStatusDto.reason;
        }
        
        bounty.updatedAt = new Date();

        return bounty;
    }

    remove(id: number): void {
        const bountyIndex = this.bounties.findIndex(b => b.id === id);
        if (bountyIndex === -1) {
            throw new NotFoundException(`해당 id(${id})의 포상금 내역이 존재하지 않습니다.`);
        }

        this.bounties.splice(bountyIndex, 1);
    }
}