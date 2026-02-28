<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

<h1 align="center">⚡ TickerTales</h1>

<p align="center">
  <strong>Real-time market news and insights at your fingertips.</strong><br>
  A blisteringly fast, modern React application that delivers instant, high-quality stock market news and equity data without needing a single paid API limit or hidden backend.
</p>

---

<p align="center">
  <img src="./assets/preview.png" alt="TickerTales Preview" width="100%" />
</p>

---

## 🔥 Features
- 🎨 **Vibrant UI**: Striking high-contrast Cyber-Violet and Neon Cyan theme built with custom glassmorphism, floating cards, and silky smooth keyframe animations.
- ⚡ **Lightning Fast Search**: Dynamic live-updating autocomplete dropdown for instantly jumping to millions of global equities and ETFs.
- 🚫 **Zero Paid APIs**: Completely bypasses paywalls and CORS restrictions using a custom lightweight Vite backend proxy to dynamically scrape data in real-time.
- 📱 **Fully Responsive**: Flawlessly adapts to any mobile, tablet, or desktop screen without compromising on style.

## 🚀 Tech Stack
- **Frontend**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Data Scraping**: [Cheerio](https://cheerio.js.org/) + Native Fetch API
- **Styling**: Pure CSS with CSS Variables & utility classes (Zero bloated frameworks)

## 📡 Live APIs (No Keys Required)
TickerTales leverages Yahoo Finance's undocumented public APIs to fetch data instantly:
1. **Live Search / Autocomplete**: Proxies to \`query2.finance.yahoo.com/v1/finance/lookup\` dynamically filtering specifically for \`type=equity,etf\` to strip out irrelevant futures and options.
2. **Real-time News Scraper**: Proxies to \`query2.finance.yahoo.com/v1/finance/search\` to extract an array of high-quality \`.news\` objects, prioritizing the extraction of stunning, high-definition thumbnail banner images directly from the JSON payload.

## 🛠️ Installation & Setup

Want to run TickerTales locally? It's plug and play.

```bash
# Clone the repository
git clone https://github.com/rishitdaru/TickerTales.git

# Navigate into the project
cd TickerTales

# Install the dependencies
npm install

# Start the Vite development and scraping server
npm run dev
```

## 🚧 Roadmap
- [ ] Add interactive historical stock price charts using lightweight SVG libraries.
- [ ] Incorporate market sentiment analysis on the fetched news articles.
- [ ] Add local storage to save your favorite "watch-listed" tickers.

---
*Disclaimer: TickerTales is a portfolio project designed for educational purposes. It relies on public Yahoo Finance endpoints which may change or become rate-limited at any time without notice.*
