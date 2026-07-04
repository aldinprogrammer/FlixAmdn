"use client";
import { useEffect, useState } from 'react';
import { fetchMovies, requests } from '../lib/tmdb';
import { Info, Play } from 'lucide-react';
import Link from 'next/link';

export default function Main() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies(requests.fetchTrending).then((data) => {
      setMovies(data);
    });
  }, []);

  const movie = movies[Math.floor(Math.random() * movies.length)];

  if (!movie) return <div className="hero-placeholder"></div>;

  const truncateString = (str, num) => {
    if (str?.length > num) {
      return str.slice(0, num) + '...';
    } else {
      return str;
    }
  };

  return (
    <div className="hero">
      <div className="hero-overlay"></div>
      <img
        className="hero-image"
        src={`https://image.tmdb.org/t/p/original/${movie?.backdrop_path}`}
        alt={movie?.title || movie?.name}
      />
      <div className="hero-content">
        <h1 className="hero-title">{movie?.title || movie?.name}</h1>
        <div className="hero-buttons">
          <button className="btn-primary btn-play">
            <Play size={20} fill="currentColor" /> Play
          </button>
          <Link href={`/movie/${movie?.id}`}>
            <button className="btn-secondary">
              <Info size={20} /> More Info
            </button>
          </Link>
        </div>
        <p className="hero-date">Released: {movie?.release_date || movie?.first_air_date}</p>
        <p className="hero-overview">{truncateString(movie?.overview, 150)}</p>
      </div>
    </div>
  );
}
