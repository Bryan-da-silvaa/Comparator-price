"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_service_1 = require("./app.service");
const app_controller_1 = require("./app.controller");
const comparator_controller_1 = require("./comparator/comparator.controller");
const rue_du_commerce_controller_1 = require("./rue-du-commerce/rue-du-commerce.controller");
const amazon_controller_1 = require("./amazon/amazon.controller");
const fnac_controller_1 = require("./fnac/fnac.controller");
const rakuten_controller_1 = require("./rakuten/rakuten.controller");
const darty_controller_1 = require("./darty/darty.controller");
const cdiscount_controller_1 = require("./cdiscount/cdiscount.controller");
const asus_controller_1 = require("./asus/asus.controller");
const configuration_1 = require("./config/configuration");
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        imports: [config_1.ConfigModule.forRoot({
                load: [configuration_1.default],
            })],
        controllers: [app_controller_1.AppController, comparator_controller_1.ComparatorController, rue_du_commerce_controller_1.RueDuCommerceController, amazon_controller_1.AmazonController, fnac_controller_1.FnacController, rakuten_controller_1.RakutenController, darty_controller_1.DartyController, cdiscount_controller_1.CdiscountController, asus_controller_1.AsusController],
        providers: [app_service_1.AppService],
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=app.module.js.map