import { useState, useEffect, useRef } from 'react';
import { fetchSuggestions } from '../../services/api';
import './SearchBar.css';

export default function SearchBar({ onSearch }) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [isFocused, setIsFocused] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const wrapperRef = useRef(null);

    // Handle click outside to close dropdown
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsFocused(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Debounced search for suggestions
    useEffect(() => {
        const fetchAutocomplete = async () => {
            if (query.trim().length > 0) {
                setIsLoading(true);
                try {
                    const results = await fetchSuggestions(query);
                    setSuggestions(results);
                } catch (e) {
                    setSuggestions([]);
                } finally {
                    setIsLoading(false);
                }
            } else {
                setSuggestions([]);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchAutocomplete();
        }, 300); // 300ms debounce

        return () => clearTimeout(timeoutId);
    }, [query]);

    const handleInputChange = (e) => {
        setQuery(e.target.value);
        setIsFocused(true);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim().toUpperCase());
            setIsFocused(false);
            if (document.activeElement) {
                document.activeElement.blur();
            }
        }
    };

    const handleSuggestionClick = (symbol) => {
        setQuery(symbol);
        onSearch(symbol);
        setIsFocused(false);
    };

    return (
        <div className="search-container" ref={wrapperRef}>
            <form onSubmit={handleSearch} className="search-form glass-panel glass-panel-hover">
                <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search for a stock (e.g., AAPL)..."
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => setIsFocused(true)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>

            {isFocused && query && suggestions.length > 0 && (
                <div className="search-suggestions glass-panel animate-slide-up">
                    {suggestions.map((item) => (
                        <div
                            key={item.symbol}
                            className="suggestion-item"
                            onClick={() => handleSuggestionClick(item.symbol)}
                        >
                            <span className="suggestion-symbol">{item.symbol}</span>
                            <span className="suggestion-name">{item.name}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
