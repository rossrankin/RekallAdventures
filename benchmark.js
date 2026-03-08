const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
    try {
        const browser = await chromium.launch();
        const page = await browser.newPage();

        let html = fs.readFileSync('story1.html', 'utf8');
        html = html.replace('function displayScene(sceneId)', 'window.displayScene = function displayScene(sceneId)');

        await page.setContent(html);

        const result = await page.evaluate(() => {
            const iterations = 10000;
            const start = performance.now();
            for (let i = 0; i < iterations; i++) {
                window.displayScene("scene1");
            }
            const end = performance.now();
            return end - start;
        });

        console.log(`Time: ${result.toFixed(2)} ms`);
        await browser.close();
    } catch (e) {
        console.error(e);
    }
})();