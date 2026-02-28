import './NewsCard.css';

export default function NewsCard({ article }) {
    // Extract data with fallbacks
    const { title, summary, url, source, time_published, banner_image } = article;

    // Format the date
    const formatDate = (dateString) => {
        if (!dateString) return '';
        try {
            // Basic formatting for YYYYMMDDTHHMMSS format often used by APIs
            if (dateString.length === 15 && dateString.includes('T')) {
                const year = dateString.substring(0, 4);
                const month = dateString.substring(4, 6);
                const day = dateString.substring(6, 8);
                return new Date(`${year}-${month}-${day}`).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric'
                });
            }
            return new Date(dateString).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric'
            });
        } catch {
            return dateString;
        }
    };

    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="news-card glass-panel glass-panel-hover animate-slide-up">
            <div className="news-image-container">
                {banner_image ? (
                    <img src={banner_image} alt={title || 'News Cover'} className="news-image" loading="lazy" />
                ) : (
                    <div className="news-image-placeholder">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                    </div>
                )}
            </div>
            <div className="news-content">
                <div className="news-meta">
                    <span className="news-source">{source || 'Market News'}</span>
                    <span className="news-date">{formatDate(time_published)}</span>
                </div>
                <h3 className="news-title">{title}</h3>
                <p className="news-summary">{summary && summary.length > 120 ? `${summary.substring(0, 120)}...` : summary}</p>
            </div>
            <div className="news-footer">
                <span className="read-more">Read Full Article</span>
                <svg className="read-more-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </div>
        </a>
    );
}
