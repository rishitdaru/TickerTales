/**
 * Fetch real news articles for a given stock ticker by calling our local scraping API
 * @param {string} ticker - The stock symbol (e.g., AAPL)
 * @returns {Promise<Array>} A promise resolving to an array of article objects
 */
export const fetchNewsForTicker = async (ticker) => {
    try {
        const response = await fetch(`/api/scrape?ticker=${encodeURIComponent(ticker)}`);
        if (!response.ok) {
            throw new Error(`Error fetching news: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("fetchNewsForTicker error:", err);
        // Return empty array on failure instead of crashing the UI
        return [];
    }
};

/**
 * Fetch autocomplete suggestions for a given query string
 * @param {string} query - The search query (e.g., AAP)
 * @returns {Promise<Array>} A promise resolving to an array of suggestion objects
 */
export const fetchSuggestions = async (query) => {
    try {
        const response = await fetch(`/api/autocomplete?q=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new Error(`Error fetching suggestions: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("fetchSuggestions error:", err);
        return [];
    }
};
