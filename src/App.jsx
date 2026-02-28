import { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import NewsGrid from './components/NewsGrid/NewsGrid';
import { fetchNewsForTicker } from './services/api';
import './index.css';

function App() {
  const [currentTicker, setCurrentTicker] = useState('');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (ticker) => {
    if (!ticker) return;

    setCurrentTicker(ticker);
    setLoading(true);
    setHasSearched(true);

    try {
      const data = await fetchNewsForTicker(ticker);
      setArticles(data);
    } catch (error) {
      console.error("Failed to fetch news:", error);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header animate-slide-up">
        <h1>TickerTales</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Real-time market news and insights at your fingertips.
        </p>
      </header>

      <main>
        <div className="animate-slide-up" style={{ animationDelay: '0.1s', position: 'relative', zIndex: 10 }}>
          <SearchBar onSearch={handleSearch} />
        </div>

        <NewsGrid
          loading={loading}
          articles={articles}
          currentTicker={currentTicker}
          hasSearched={hasSearched}
        />
      </main>
    </div>
  );
}

export default App;
