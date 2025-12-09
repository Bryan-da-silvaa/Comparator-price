import { Controller, Get, Query } from '@nestjs/common';

@Controller('rue-du-commerce')
export class RueDuCommerceController {
    @Get()
    async Search(@Query() query): Promise<any> {
        return {
            name: query.name,
            search : query.search
        };
    }
}
