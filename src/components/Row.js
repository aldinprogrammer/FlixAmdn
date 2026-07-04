"use client";
import { useEffect, useState, useRef } from 'react';
import { fetchMovies } from '../lib/tmdb';
import Movie from './Movie';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Row({ title, fetchURL, rowID }) {
  const [movies, setMovies] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    fetchMovies(fetchURL).then((data) => setMovies(data));
  }, [fetchURL]);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= 500;
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += 500;
    }
  };

  return (
    <div className="row-container">
      <h2 className="row-title">{title}</h2>
      <div className="row-wrapper">
        <ChevronLeft onClick={slideLeft} className="slider-arrow left" size={40} />
        <div id={'slider' + rowID} className="row-slider" ref={sliderRef}>
          {movies.map((item, id) => (
            <Movie key={id} item={item} />
          ))}
        </div>
        <ChevronRight onClick={slideRight} className="slider-arrow right" size={40} />
      </div>
    </div>
  );
}
