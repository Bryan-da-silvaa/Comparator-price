"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComparatorController = void 0;
const common_1 = require("@nestjs/common");
const puppeteer = require('puppeteer');
let ComparatorController = class ComparatorController {
    async findSearch() {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        await page.goto('https://www.rueducommerce.fr/r/asus-zenbook-duo.html', { waitUntil: 'networkidle2' });
        const infos = await page.evaluate(() => {
            const search = [];
            let title = "No Title";
            let description = "No Description";
            let price = "No Price";
            document.querySelectorAll('.item').forEach((element) => {
                search.push({
                    title: (element.querySelector('.item__title>a') != null ? element.querySelector('.item__title>a').getAttribute('title') : title),
                    link: (element.querySelector('.item__title>a') != null ? "https://www.rueducommerce.fr/" + element.querySelector('.item__title>a').getAttribute('href') : "No link"),
                    description: (element.querySelector('.item__caracs>a') != null ? element.querySelector('p.item__caracs>a').textContent : description),
                    price: (element.querySelector('.item__price--new-box>span') != null ? element.querySelector('.item__price--new-box>span').textContent : price) + " €"
                });
            });
            return search;
        });
        await browser.close();
        return infos;
    }
};
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ComparatorController.prototype, "findSearch", null);
ComparatorController = __decorate([
    (0, common_1.Controller)('comparator')
], ComparatorController);
exports.ComparatorController = ComparatorController;
//# sourceMappingURL=comparator.controller.js.map