import * as cheerio from 'cheerio';
import fs from 'fs';

async function testFetchAndDumpHTML(ticker) {
    try {
        const gnUrl = `https://news.google.com/search?q=${ticker}+stock&hl=en-US&gl=US&ceid=US:en`;
        console.log("Fetching: " + gnUrl);

        const response = await fetch(gnUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept-Language': 'en-US,en;q=0.9',
            }
        });

        const html = await response.text();
        fs.writeFileSync('dump.html', html);

        const $ = cheerio.load(html);
        let count = 0;

        // In mobile or standard google news, items are often in c-wiz or article tags.
        // Let's just find tags with 'a' that look like articles.
        const articles = [];

        $('article').each((i, el) => {
            count++;
            const title = $(el).find('h3').text() || $(el).find('h4').text() || $(el).find('a').text();
            const img = $(el).find('figure img').attr('src') || $(el).find('img').attr('src');
            const link = $(el).find('a').attr('href');
            articles.push({ title, img, link });
        });

        console.log(`Found ${count} <article> elements`);

        if (count === 0) {
            // Let's try parsing c-wiz
            $('c-wiz').each((i, el) => {
                // ...
            });

            // Find any img tags
            console.log(`Total img tags: ${$('img').length}`);
            $('img').each((i, el) => {
                if (i < 5) console.log("IMG: " + $(el).attr('src'));
            });
        } else {
            console.log(articles.slice(0, 3));
        }

    } catch (err) {
        console.error(err);
    }
}

testFetchAndDumpHTML('AAPL');
