import * as cheerio from 'cheerio';

async function testYahooRSS(ticker) {
    try {
        const rssUrl = `https://finance.yahoo.com/rss/headline?s=${ticker}`;
        console.log("Fetching: " + rssUrl);

        const response = await fetch(rssUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0',
            }
        });

        const xml = await response.text();
        const $ = cheerio.load(xml, { xmlMode: true });
        const articles = [];

        $('item').each((i, element) => {
            if (i >= 5) return; // limit to 5

            const title = $(element).find('title').text();
            const link = $(element).find('link').text();
            const pubDate = $(element).find('pubDate').text();

            // Yahoo finance doesn't reliably put source, but sometimes in description

            // Let's check for media:content or similar
            let banner_image = null;
            // Some RSS feeds use <media:content url="...">
            const mediaContent = $(element).find('media\\:content, content').attr('url');
            if (mediaContent) banner_image = mediaContent;

            articles.push({
                title,
                url: link,
                pubDate,
                banner_image
            });
        });

        console.log("Yahoo Finance RSS:", JSON.stringify(articles, null, 2));

    } catch (err) {
        console.error(err);
    }
}

async function testYahooSearchRSS(ticker) {
    try {
        const rssUrl = `https://search.yahoo.com/news/rss?p=${ticker}+stock`;
        console.log("\nFetching: " + rssUrl);

        const response = await fetch(rssUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0',
            }
        });

        const xml = await response.text();
        const $ = cheerio.load(xml, { xmlMode: true });
        const articles = [];

        $('item').each((i, element) => {
            if (i >= 5) return; // limit to 5

            const title = $(element).find('title').text();
            const link = $(element).find('link').text();
            const pubDate = $(element).find('pubDate').text();
            const source = $(element).find('source').text();

            let banner_image = null;
            // Yahoo search news usually has thumbnails
            // <media:content url="..." /> or in <media:thumbnail url="..."/>
            let mediaHtml = $(element).html(); // lets check the raw item

            const mediaThumb = $(element).find('media\\:content').attr('url') || $(element).find('media\\:thumbnail').attr('url');
            if (mediaThumb) banner_image = mediaThumb;

            // Also check if img is in description
            // ...

            articles.push({
                title,
                source: source,
                banner_image
            });
        });

        console.log("Yahoo Search News RSS:", JSON.stringify(articles, null, 2));

    } catch (err) {
        console.error(err);
    }
}

testYahooRSS('AAPL');
testYahooSearchRSS('AAPL');
