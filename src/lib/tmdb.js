const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const fetchMovies = async (endpoint) => {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch movies from ${endpoint}`);
    }
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching from TMDB:', error);
    return [];
  }
};

export const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=28`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=35`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=27`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=10749`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=99`,
};

export const fetchMovieDetail = async (id) => {
  try {
    const res = await fetch(BASE_URL + '/movie/' + id + '?api_key=' + API_KEY + '&language=en-US');
    if (!res.ok) throw new Error('Failed to fetch movie detail');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};


export const fetchGenres = async () => {
  try {
    const res = await fetch(BASE_URL + '/genre/movie/list?api_key=' + API_KEY + '&language=en-US');
    if (!res.ok) throw new Error('Failed to fetch genres');
    const data = await res.json();
    return data.genres;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const fetchCountries = async () => {
  try {
    const res = await fetch(BASE_URL + '/configuration/countries?api_key=' + API_KEY);
    if (!res.ok) throw new Error('Failed to fetch countries');
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const searchMovies = async (query, genre, country, page = 1) => {
  try {
    let url = '';
    if (query) {
      // If text query exists, use search endpoint
      url = BASE_URL + '/search/movie?api_key=' + API_KEY + '&query=' + encodeURIComponent(query) + '&page=' + page;
    } else {
      // If no text query, use discover endpoint for filters
      url = BASE_URL + '/discover/movie?api_key=' + API_KEY + '&language=en-US&sort_by=popularity.desc&page=' + page;
      if (genre) url += '&with_genres=' + genre;
      if (country) url += '&with_origin_country=' + country;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to search movies');
    const data = await res.json();
    
    let results = data.results;
    
    // Client-side filtering if text query was used alongside dropdowns
    if (query) {
      if (genre) {
        results = results.filter(movie => movie.genre_ids && movie.genre_ids.includes(parseInt(genre)));
      }
      if (country) {
        results = results.filter(movie => !movie.origin_country || movie.origin_country.includes(country) || !country);
      }
    }
    
    return { results, total_pages: data.total_pages };
  } catch (error) {
    console.error(error);
    return [];
  }
};

