"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelComparator = void 0;
const puppeteer = require('puppeteer');
class ModelComparator {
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
}
exports.ModelComparator = ModelComparator;
//# sourceMappingURL=ModelComparator.js.map