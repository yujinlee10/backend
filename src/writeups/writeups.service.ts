import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { Writeup, WriteupCategory } from './entities/writeup.entity';
import { CreateWriteupDto } from './dto/create-writeup.dto';
import { UpdateWriteupDto } from './dto/update-writeup.dto';
import { LikeWriteupDto } from './dto/like-writeup.dto';

@Injectable()
export class WriteupsService {
    private writeups: Writeup[] = [];
    private idCounter = 1;

    create(createWriteupDto: CreateWriteupDto): Writeup {
    const writeup: Writeup = {
        id: this.idCounter++,
        ...createWriteupDto,
        views: 0, 
        likes: 0, 
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    this.writeups.push(writeup);
    return writeup;
}

findAll(category?: WriteupCategory, keyword?: string): Writeup[] {
    let result = this.writeups;

    if (category) {
        result = result.filter(w => w.category === category);
    }

    if (keyword) {
        const lowerKeyword = keyword.toLowerCase();
        result = result.filter(
            w =>
                w.title.toLowerCase().includes(lowerKeyword) ||
                w.content.toLowerCase().includes(lowerKeyword),
            );
        }
        return result; 
}

findOne(id: number): Writeup {
    const writeup = this.writeups.find(w => w.id === id);
    if (!writeup) {
        throw new NotFoundException(`해당 id(${id})의 라이트업이 존재하지 않습니다.`); 
    }
    writeup.views += 1; 
    return writeup; 
}

update(id: number, updateWriteupDto: UpdateWriteupDto): Writeup {
    const writeup = this.writeups.find(w => w.id === id);
    if (!writeup) {
        throw new NotFoundException(`해당 id(${id})의 라이트업이 존재하지 않습니다.`); 
    }

    if (writeup.author !== updateWriteupDto.author) {
        throw new ForbiddenException('작성자만 수정할 수 있습니다.'); 
    }

    if (updateWriteupDto.title) writeup.title = updateWriteupDto.title;
    if (updateWriteupDto.content) writeup.content = updateWriteupDto.content;
    if (updateWriteupDto.category) writeup.category = updateWriteupDto.category;
    writeup.updatedAt = new Date(); 

    return writeup; 
}

remove(id: number, author: string): void {
    const writeupIndex = this.writeups.findIndex(w => w.id === id);
    if (writeupIndex === -1) {
        throw new NotFoundException(`해당 id(${id})의 라이트업이 존재하지 않습니다.`); 
    }

    if (this.writeups[writeupIndex].author !== author) {
        throw new ForbiddenException('작성자만 삭제할 수 있습니다.'); 
    }

    this.writeups.splice(writeupIndex, 1);
}


like(id: number, likeWriteupDto: LikeWriteupDto): Writeup {
    const writeup = this.writeups.find(w => w.id === id);
    if (!writeup) {
        throw new NotFoundException(`해당 id(${id})의 라이트업이 존재하지 않습니다.`); 
    }
    
    writeup.likes += 1; 
    writeup.updatedAt = new Date(); 
    return writeup; 
}
}