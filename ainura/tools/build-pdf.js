// Собирает PDF памятки по страховке из strahovka/print.html.
// Запуск из папки ainura:  node tools/build-pdf.js
// Нужен Playwright (npm i playwright) или любой установленный Chromium.
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const dir = path.join(__dirname, '..', 'strahovka');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(dir, 'print.html'));
  await page.pdf({
    path: path.join(dir, 'pamyatka-strahovka.pdf'),
    preferCSSPageSize: true,
    printBackground: true
  });
  await browser.close();
  console.log('Готово: strahovka/pamyatka-strahovka.pdf');
})();
