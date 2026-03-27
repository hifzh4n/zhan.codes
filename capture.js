const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const urls = [
  { url: 'https://hifzh4n.github.io/sudokugame/', name: 'sudoku.png' },
  { url: 'https://hifzh4n.github.io/document-converter/', name: 'converter.png' },
  { url: 'https://permatautem.vercel.app/', name: 'org.png' },
  { url: 'https://prime.tauhusoya.me/', name: 'store.png' },
  { url: 'https://hifzh4n.github.io/wedding/', name: 'wedding.png' },
  { url: 'https://hifzh4n.github.io/currency-converter/', name: 'currency.png' },
  { url: 'https://hifzh4n.github.io/portfolio/', name: 'portfolio.png' },
];

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  for (const item of urls) {
    try {
      console.log(`Navigating to ${item.url}...`);
      await page.goto(item.url, { waitUntil: 'networkidle2', timeout: 30000 });
      // wait a bit for animations to settle
      await new Promise(r => setTimeout(r, 2000));
      const outputPath = path.join(__dirname, 'public', 'assets', item.name);
      await page.screenshot({ path: outputPath });
      console.log(`Saved screenshot: ${item.name}`);
    } catch (e) {
      console.error(`Failed taking screenshot for ${item.url}:`, e.message);
    }
  }

  await browser.close();
  console.log('All screenshots completed successfully.');
})();
