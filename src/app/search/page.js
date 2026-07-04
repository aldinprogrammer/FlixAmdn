"use client";
import { useEffect, useState } from 'react';
import { fetchGenres, fetchCountries, searchMovies } from '@/lib/tmdb';
import Movie from '@/components/Movie';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const [country, setCountry] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [genresList, setGenresList] = useState([]);
  const [countriesList, setCountriesList] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchGenres().then(data => setGenresList(data));
    fetchCountries().then(data => setCountriesList(data));
  }, []);

  // Fetch data when filters or query changes (reset to page 1)
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setLoading(true);
      setPage(1);
      searchMovies(query, genre, country, 1).then(data => {
        setResults(data.results || []);
        setTotalPages(data.total_pages || 1);
        setLoading(false);
      });
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query, genre, country]);

  // Fetch more data when 'page' state changes and is > 1
  useEffect(() => {
    if (page > 1) {
      searchMovies(query, genre, country, page).then(data => {
        setResults(prev => [...prev, ...(data.results || [])]);
        setTotalPages(data.total_pages || 1);
      });
    }
  }, [page]);

  const loadMore = () => {
    if (page < totalPages) {
      setPage(prev => prev + 1);
    }
  };

  return (
    <div className="search-container">
      <div className="search-header">
        <h1 className="search-title">Search Movies</h1>
        <div className="search-filters">
          <input 
            type="text" 
            placeholder="Search by title..." 
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          
          <select 
            className="search-select" 
            value={genre} 
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">All Genres</option>
            {genresList.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
          
          <select 
            className="search-select" 
            value={country} 
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="">All Countries</option>
            {countriesList
              .sort((a, b) => a.english_name.localeCompare(b.english_name))
              .map(c => (
              <option key={c.iso_3166_1} value={c.iso_3166_1}>{c.english_name}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && page === 1 ? (
        <p style={{color: '#a3a3a3'}}>Loading results...</p>
      ) : results.length > 0 ? (
        <>
          <div className="search-results">
            {results.map((item, id) => (
              <div key={id} style={{width: '100%', minWidth: 'auto', height: '100%', aspectRatio: '16/9'}}>
                <Movie item={item} />
              </div>
            ))}
          </div>
          
          {page < totalPages && (
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <button className="btn-secondary" onClick={loadMore}>
                Load More
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="no-results">No movies found matching your criteria.</p>
      )}
    </div>
  );
}
