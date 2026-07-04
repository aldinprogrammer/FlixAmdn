"use client";
import { useState } from 'react';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function Movie({ item }) {
  const [like, setLike] = useState(false);

  // Filter out items without an image
  if (!item?.backdrop_path) return null;

  return (
    <div className="movie-card">
      <img
        className="movie-image"
        src={`https://image.tmdb.org/t/p/w500/${item?.backdrop_path}`}
        alt={item?.title || item?.name}
      />
      <div className="movie-overlay">
        <p className="movie-title">{item?.title || item?.name}</p>
        <p className="movie-like" onClick={() => setLike(!like)}>
          {like ? <Heart fill="white" size={20} /> : <Heart size={20} />}
        </p>
        <Link href={`/movie/${item?.id}`}>
          <button className="btn-details">Details</button>
        </Link>
      </div>
    </div>
  );
}
