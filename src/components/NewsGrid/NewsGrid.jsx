import NewsCard from '../NewsCard/NewsCard';
import './NewsGrid.css';

export default function NewsGrid({ loading, articles, currentTicker, hasSearched }) {
    if (loading) {
        return (
            <div className="news-grid-container">
                <h2 className="grid-heading animate-pulse">Fetching news for {currentTicker}...</h2>
                <div className="news-grid">
                    {/* Render 6 skeleton loading cards */}
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="skeleton-card glass-panel animate-pulse">
                            <div className="skeleton-img"></div>
                            <div className="skeleton-content">
                                <div className="skeleton-meta"></div>
                                <div className="skeleton-title"></div>
                                <div className="skeleton-title short"></div>
                                <div className="skeleton-text"></div>
                                <div className="skeleton-text"></div>
                                <div className="skeleton-text short"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (hasSearched && (!articles || articles.length === 0)) {
        return (
            <div className="empty-state glass-panel animate-slide-up">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="empty-icon">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3>No news found</h3>
                <p>We couldn't find any recent news for {currentTicker}. Try searching for another ticker.</p>
            </div>
        );
    }

    if (!hasSearched) {
        return (
            <div className="welcome-state glass-panel animate-slide-up">
                <h2>Welcome to TickerTales</h2>
                <p>Search for your favorite stock (like AAPL or TSLA) to get real-time news and sentiment.</p>
            </div>
        );
    }

    return (
        <div className="news-grid-container">
            <div className="grid-header animate-slide-up">
                <h2 className="grid-heading">Latest on <span className="highlight">{currentTicker}</span></h2>
                <span className="article-count">{articles.length} articles found</span>
            </div>
            <div className="news-grid">
                {articles.map((article, index) => (
                    <div key={index} style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }} className="animate-slide-up">
                        <NewsCard article={article} />
                    </div>
                ))}
            </div>
        </div>
    );
}
