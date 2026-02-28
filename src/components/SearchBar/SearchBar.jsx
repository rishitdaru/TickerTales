import { useState, useEffect, useRef } from 'react';
import { fetchSuggestions } from '../../services/api';
import './SearchBar.css';

export default function SearchBar({ onSearch }) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [isFocused, setIsFocused] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const wrapperRef = useRef(null);

    // Handle click outside to close dropdown
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsFocused(false);
                setActiveIndex(-1);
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
                    setActiveIndex(-1); // reset selection on new results
                } catch (e) {
                    setSuggestions([]);
                } finally {
                    setIsLoading(false);
                }
            } else {
                setSuggestions([]);
                setActiveIndex(-1);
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

    const handleKeyDown = (e) => {
        if (!isFocused || suggestions.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIndex(prev => Math.min(prev + 1, suggestions.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIndex(prev => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter' && activeIndex >= 0) {
            e.preventDefault();
            const selected = suggestions[activeIndex];
            setQuery(selected.symbol);
            onSearch(selected.symbol);
            setIsFocused(false);
            setActiveIndex(-1);
            if (document.activeElement) document.activeElement.blur();
        } else if (e.key === 'Escape') {
            setIsFocused(false);
            setActiveIndex(-1);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim().toUpperCase());
            setIsFocused(false);
            setActiveIndex(-1);
            if (document.activeElement) {
                document.activeElement.blur();
            }
        }
    };

    const handleSuggestionClick = (symbol) => {
        setQuery(symbol);
        onSearch(symbol);
        setIsFocused(false);
        setActiveIndex(-1);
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
                    onKeyDown={handleKeyDown}
                />
                <button type="submit" className="search-button">Search</button>
            </form>

            {isFocused && query && suggestions.length > 0 && (
                <div className="search-suggestions glass-panel animate-slide-up">
                    {suggestions.map((item, index) => (
                        <div
                            key={item.symbol}
                            className={`suggestion-item${index === activeIndex ? ' suggestion-item--active' : ''}`}
                            onClick={() => handleSuggestionClick(item.symbol)}
                            onMouseEnter={() => setActiveIndex(index)}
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
