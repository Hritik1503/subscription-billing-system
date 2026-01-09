import { Body, Controller, Post } from '@nestjs/common';
import { UsageService } from './usage.service';

@Controller('usage')
export class UsageController {
    constructor(private readonly usageService: UsageService) {}

    @Post()
    recordUsage(
            @Body() 
            body: { userId: number; 
                action: string; 
                usedUnits: number;
        },
    ) {
        return this.usageService.record(body);
    }
}