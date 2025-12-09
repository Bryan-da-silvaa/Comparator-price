import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppService } from './app.service';

import { AppController } from './app.controller';
import { ComparatorController } from './comparator/comparator.controller';

import { RueDuCommerceController } from './rue-du-commerce/rue-du-commerce.controller';
import { AmazonController } from './amazon/amazon.controller';
import { FnacController } from './fnac/fnac.controller';
import { RakutenController } from './rakuten/rakuten.controller';
import { DartyController } from './darty/darty.controller';
import { CdiscountController } from './cdiscount/cdiscount.controller';
import { AsusController } from './asus/asus.controller';

import configuration from './config/configuration';

@Module({
    imports: [ConfigModule.forRoot({
        load: [configuration],
    })],
    controllers: [AppController, ComparatorController, RueDuCommerceController, AmazonController, FnacController, RakutenController, DartyController, CdiscountController, AsusController],
    providers: [AppService],
})
export class AppModule {}
