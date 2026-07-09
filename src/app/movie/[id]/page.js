"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { fetchMovieDetail } from '@/lib/tmdb';
import { UserAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { arrayUnion, doc, onSnapshot, setDoc, updateDoc, getDoc } from 'firebase/firestore';
import { Heart, Plus, Play, X } from 'lucide-react';
import AdBanner300 from '@/components/ads/AdBanner300';

export default function MovieDetail() {
  const { id } = useParams();
  const { user } = UserAuth();
  const [movie, setMovie] = useState(null);
  const [like, setLike] = useState(false);
  
  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');

  // Player state
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    if (id) {
      fetchMovieDetail(id).then((data) => setMovie(data));
    }
  }, [id]);

  useEffect(() => {
    if (user && id) {
      // Check if movie is liked
      const unsubUser = onSnapshot(doc(db, 'users', user.uid), (doc) => {
        if (doc.exists()) {
          const savedShows = doc.data().savedShows || [];
          const isLiked = savedShows.some((item) => item.id === parseInt(id));
          setLike(isLiked);
        }
      });

      return () => unsubUser();
    }
  }, [user, id]);

  useEffect(() => {
    if (id) {
      // Fetch reviews
      const unsubReviews = onSnapshot(doc(db, 'reviews', id), (doc) => {
        if (doc.exists()) {
          setReviews(doc.data().comments || []);
        } else {
          setReviews([]);
        }
      });
      return () => unsubReviews();
    }
  }, [id]);

  const saveShow = async () => {
    if (user) {
      setLike(!like);
      const userDocRef = doc(db, 'users', user.uid);
      const movieData = {
        id: movie.id,
        title: movie.title || movie.name,
        img: movie.backdrop_path || movie.poster_path,
      };

      try {
        const docSnap = await getDoc(userDocRef);
        if (!docSnap.exists()) {
          await setDoc(userDocRef, { savedShows: [movieData] });
        } else {
          const savedShows = docSnap.data().savedShows || [];
          const isCurrentlyLiked = savedShows.some((item) => item.id === movie.id);
          
          if (isCurrentlyLiked) {
            const result = savedShows.filter((item) => item.id !== movie.id);
            await updateDoc(userDocRef, { savedShows: result });
          } else {
            await updateDoc(userDocRef, { savedShows: arrayUnion(movieData) });
          }
        }
      } catch (error) {
        alert("Error saving show: " + error.message + " (Apakah Anda sudah mengaktifkan Firestore Database di konsol Firebase?)");
        console.error("Error saving show:", error);
      }
    } else {
      alert('Please log in to save a movie');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please log in to leave a review');
      return;
    }
    if (!reviewText.trim()) return;

    const reviewDocRef = doc(db, 'reviews', id);
    const newReview = {
      userEmail: user.email,
      text: reviewText,
      date: new Date().toISOString()
    };

    try {
      const docSnap = await getDoc(reviewDocRef);
      if (!docSnap.exists()) {
        await setDoc(reviewDocRef, { comments: [newReview] });
      } else {
        await updateDoc(reviewDocRef, { comments: arrayUnion(newReview) });
      }
      setReviewText('');
    } catch (error) {
      alert("Error adding review: " + error.message);
      console.error("Error adding review:", error);
    }
  };

  if (!movie) return <div className="movie-detail-container" style={{background: '#141414'}}></div>;

  // Determine if it's a TV Show (has name or first_air_date) or Movie
  const isTVShow = movie.name || movie.first_air_date;
  
  // Construct embed URL based on type
  // Default to season 1 episode 1 if it's a TV show since TMDB detail doesn't track current user watching progress
  const embedUrl = isTVShow 
    ? `https://multiembed.mov/?video_id=${movie.id}&tmdb=1&s=1&e=1` 
    : `https://multiembed.mov/?video_id=${movie.id}&tmdb=1`;

  return (
    <>
      <div 
        className="movie-detail-container"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie?.backdrop_path})` }}
      >
        <div className="movie-detail-overlay">
          <div className="movie-detail-content">
            <img 
              className="movie-poster"
              src={`https://image.tmdb.org/t/p/w500/${movie?.poster_path}`} 
              alt={movie?.title || movie?.name} 
            />
            <div className="movie-info">
              <h1>{movie?.title || movie?.name}</h1>
              {movie?.tagline && <p className="movie-tagline">"{movie?.tagline}"</p>}
              
              <div className="movie-genres">
                {movie?.genres?.map(genre => (
                  <span key={genre.id} className="genre-tag">{genre.name}</span>
                ))}
              </div>
              
              <p className="movie-overview">{movie?.overview}</p>
              
              <div style={{display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px'}}>
                <button 
                  className="btn-play-large"
                  onClick={() => setShowPlayer(true)}
                >
                  <Play size={20} fill="currentColor" /> Play
                </button>
                
                <button 
                  className={`btn-favorite ${like ? 'active' : ''}`}
                  onClick={saveShow}
                >
                  {like ? <Heart fill="black" size={20} /> : <Plus size={20} />}
                  {like ? 'Saved to My List' : 'Add to My List'}
                </button>
              </div>
            </div>
          </div>

          <div className="review-section">
            <h2>Reviews</h2>
            
            <form className="review-input-container" onSubmit={submitReview}>
              <textarea 
                className="review-textarea" 
                placeholder="What did you think about this title?"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              ></textarea>
              <button className="btn-primary" style={{alignSelf: 'flex-start'}} type="submit">
                Post Review
              </button>
            </form>

            <div className="review-list">
              {reviews.length === 0 ? (
                <p style={{color: '#a3a3a3'}}>No reviews yet. Be the first to review!</p>
              ) : (
                reviews.map((rev, index) => (
                  <div key={index} className="review-item">
                    <p className="review-user">{rev.userEmail}</p>
                    <p className="review-date">{new Date(rev.date).toLocaleDateString()}</p>
                    <p className="review-text">{rev.text}</p>
                  </div>
                )).reverse()
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Video Player Modal Overlay */}
      {showPlayer && (
        <div className="player-modal-overlay" onClick={() => setShowPlayer(false)}>
          <div className="player-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="player-modal-close" onClick={() => setShowPlayer(false)}>
              <X size={36} />
            </button>
            <iframe 
              src={embedUrl} 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              allowFullScreen 
              title="Video Player"
              style={{ borderRadius: '8px' }}
            ></iframe>
            <div style={{ marginTop: '15px' }}>
              <AdBanner300 />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
