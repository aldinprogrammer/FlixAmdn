"use client";
import { useEffect, useState } from 'react';
import { UserAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import Link from 'next/link';

export default function MyList() {
  const { user } = UserAuth();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (user) {
      const unsub = onSnapshot(doc(db, 'users', user.uid), (doc) => {
        if (doc.exists()) {
          setMovies(doc.data().savedShows || []);
        } else {
          setMovies([]);
        }
      });
      return () => unsub();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="mylist-container" style={{textAlign: 'center', paddingTop: '150px'}}>
        <h2>Please log in to view your list.</h2>
        <Link href="/login">
          <button className="btn-primary" style={{marginTop: '20px'}}>Sign In</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mylist-container">
      <h1 className="mylist-title">My List</h1>
      {movies.length === 0 ? (
        <p style={{color: '#a3a3a3'}}>You haven't saved any movies yet.</p>
      ) : (
        <div className="mylist-grid">
          {movies.map((item, id) => (
            <div key={id} className="movie-card" style={{width: '100%', minWidth: 'auto', height: '100%', aspectRatio: '16/9'}}>
              <img
                className="movie-image"
                src={`https://image.tmdb.org/t/p/w500/${item?.img}`}
                alt={item?.title}
              />
              <div className="movie-overlay">
                <p className="movie-title">{item?.title}</p>
                <Link href={`/movie/${item?.id}`}>
                  <button className="btn-details">Details</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
