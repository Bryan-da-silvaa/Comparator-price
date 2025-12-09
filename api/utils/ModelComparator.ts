const puppeteer = require('puppeteer');
export class Utils {
    async ModelComparator(): Promise<any> {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        await page.goto('https://www.rueducommerce.fr/r/asus-zenbook-duo.html', {waitUntil: 'networkidle2'});
        const infos = await page.evaluate(() => {
            const search = [];
            let title = "No Title";
            let description = "No Description";
            let price = "No Price";
            document.querySelectorAll('.item').forEach((element) => {
                search.push({
                    title: (element.querySelector('.item__title>a') != null ? element.querySelector('.item__title>a').getAttribute('title') : title),
                    description: (element.querySelector('.item__caracs>a') != null ? element.querySelector('p.item__caracs>a').textContent : description),
                    link: (element.querySelector('.item__title>a') != null ? "https://www.rueducommerce.fr/" + element.querySelector('.item__title>a').getAttribute('href') : "No link"),
                    price: (element.querySelector('.item__price--new-box>span') != null ? element.querySelector('.item__price--new-box>span').textContent : price) + " €"
                });
            });
            return search;
        });
        await browser.close();
        return infos;
    }
}