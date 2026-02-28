import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const newsScraperPlugin = () => ({
  name: 'news-scraper',
  configureServer(server) {
    server.middlewares.use('/api', async (req, res) => {
      // Parse the ticker from the URL query params
      const url = new URL(req.url, `http://${req.headers.host}`);

      // req.url will be stripped of the mount path '/api', so we check url.pathname
      if (url.pathname === '/autocomplete') {
        const query = url.searchParams.get('q');
        if (!query) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Query is required' }));
          return;
        }

        try {
          // Use Yahoo Finance lookup endpoint which correctly filters by asset type
          const yahooUrl = `https://query2.finance.yahoo.com/v1/finance/lookup?query=${query}&type=equity,etf`;
          const response = await fetch(yahooUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0' }
          });

          if (!response.ok) throw new Error('Failed to fetch autocomplete');
          const data = await response.json();

          let suggestions = [];
          if (data && data.finance && data.finance.result && data.finance.result.length > 0) {
            const docs = data.finance.result[0].documents || [];
            const mapped = docs.map(q => ({
              symbol: q.symbol,
              name: q.shortName || q.longName || q.symbol
            }));

            // Prioritize those whose symbol or name starts with the query
            const qLower = query.toLowerCase();
            mapped.sort((a, b) => {
              const aStart = a.symbol.toLowerCase().startsWith(qLower) || a.name.toLowerCase().startsWith(qLower);
              const bStart = b.symbol.toLowerCase().startsWith(qLower) || b.name.toLowerCase().startsWith(qLower);
              if (aStart && !bStart) return -1;
              if (!aStart && bStart) return 1;
              return 0;
            });

            suggestions = mapped.slice(0, 6);
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(suggestions));
        } catch (err) {
          console.error('Autocomplete API error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message }));
        }
        return;
      }

      // existing /api/scrape route
      if (url.pathname !== '/scrape') return;

      const ticker = url.searchParams.get('ticker');

      if (!ticker) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Ticker is required' }));
        return;
      }

      try {
        // We use Yahoo Finance's unofficial search endpoint which reliably returns news with high-res thumbnails
        const yahooUrl = `https://query2.finance.yahoo.com/v1/finance/search?q=${ticker}&quotesCount=0&newsCount=12`;

        const response = await fetch(yahooUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.127 Safari/537.36'
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch from Yahoo Finance');
        }

        const data = await response.json();
        const rawNews = data.news || [];

        // Map Yahoo's response to our app's format
        const articles = rawNews.map(item => {
          // Find the highest resolution image
          let banner_image = null;
          if (item.thumbnail && item.thumbnail.resolutions && item.thumbnail.resolutions.length > 0) {
            // The first one is usually the highest resolution ('original')
            banner_image = item.thumbnail.resolutions[0].url;
          }

          return {
            title: item.title,
            summary: '', // We don't get full summary from this endpoint without fetching the article
            url: item.link,
            source: item.publisher || 'Yahoo Finance',
            time_published: item.providerPublishTime ? new Date(item.providerPublishTime * 1000).toISOString() : new Date().toISOString(),
            banner_image: banner_image
          };
        });

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(articles));
      } catch (err) {
        console.error('Yahoo API error:', err);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: err.message }));
      }
    });
  }
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), newsScraperPlugin()],
})
