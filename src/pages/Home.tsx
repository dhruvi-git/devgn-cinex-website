import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import type { Movie } from '../context/BookingContext';
import { MOVIES } from '../data/movieData';
import { Play, Calendar, Search, ChevronLeft, ChevronRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { bookingState, selectMovie } = useBooking();
  const [activeFilter, setActiveFilter] = useState<'showing' | 'upcoming'>('showing');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedFormat, setSelectedFormat] = useState('All');
  
  // Hero Carousel State
  const bannerMovies = MOVIES.slice(0, 3);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % bannerMovies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [bannerMovies.length]);

  const handleMovieClick = (movie: Movie) => {
    selectMovie(movie);
    onNavigate('movie-detail');
  };

  const handleBookClick = (e: React.MouseEvent, movie: Movie) => {
    e.stopPropagation();
    selectMovie(movie);
    onNavigate('booking-flow');
  };

  const filteredMovies = MOVIES.filter((movie) => {
    // Basic filter by Showing vs Upcoming
    const isUpcoming = movie.id === 'pushpa-2' || movie.id === 'gladiator-two';
    const statusMatch = activeFilter === 'showing' ? !isUpcoming : isUpcoming;

    // Search query match
    const searchMatch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()));

    // Language match
    const languageMatch = selectedLanguage === 'All' || movie.language.includes(selectedLanguage);

    // Format match
    const formatMatch = selectedFormat === 'All' || movie.format.some(f => f.includes(selectedFormat));

    return statusMatch && searchMatch && languageMatch && formatMatch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', paddingBottom: '4rem' }}>
      
      {/* Hero Carousel */}
      <div style={{
        position: 'relative',
        height: '480px',
        width: '100%',
        overflow: 'hidden',
        background: '#000000',
      }}>
        {bannerMovies.map((movie, idx) => (
          <div
            key={movie.id}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `linear-gradient(to right, rgba(var(--bg-main-rgb), 1) 0%, rgba(var(--bg-main-rgb), 0.95) 35%, rgba(var(--bg-main-rgb), 0.5) 70%, rgba(var(--bg-main-rgb), 0.9) 100%), url(${movie.banner})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: idx === carouselIndex ? 1 : 0,
              transform: idx === carouselIndex ? 'scale(1)' : 'scale(1.05)',
              transition: 'opacity 1s ease-in-out, transform 1.2s ease-in-out',
              zIndex: idx === carouselIndex ? 1 : 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {idx === carouselIndex && (
              <div className="container animate-slide-up" style={{
                color: '#ffffff',
                maxWidth: '650px',
                padding: '2rem 1.5rem',
              }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  <span className="badge badge-gold">POPULAR CHOICE</span>
                  <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none' }}>
                    {movie.duration}
                  </span>
                </div>
                <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                  {movie.title}
                </h1>
                <p style={{ fontSize: '1.05rem', color: '#e5e7eb', marginBottom: '2rem', lineHeight: '1.6', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                  {movie.synopsis.slice(0, 150)}...
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    onClick={() => handleMovieClick(movie)}
                    className="btn btn-primary"
                  >
                    <Play size={18} fill="currentColor" /> Watch Info
                  </button>
                  <button 
                    onClick={(e) => handleBookClick(e, movie)}
                    className="btn btn-outline-gold"
                  >
                    Book Tickets
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Carousel Controls */}
        <button 
          onClick={() => setCarouselIndex((prev) => (prev - 1 + bannerMovies.length) % bannerMovies.length)}
          className="btn glass"
          style={{
            position: 'absolute',
            left: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            padding: '0.75rem',
            borderRadius: 'var(--radius-full)',
            color: '#fff',
            border: 'none'
          }}
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={() => setCarouselIndex((prev) => (prev + 1) % bannerMovies.length)}
          className="btn glass"
          style={{
            position: 'absolute',
            right: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            padding: '0.75rem',
            borderRadius: 'var(--radius-full)',
            color: '#fff',
            border: 'none'
          }}
        >
          <ChevronRight size={24} />
        </button>

        {/* Slider Indicator Dots */}
        <div style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0.5rem',
          zIndex: 2
        }}>
          {bannerMovies.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCarouselIndex(idx)}
              style={{
                width: idx === carouselIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: idx === carouselIndex ? 'var(--gold-primary)' : 'rgba(255, 255, 255, 0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="container animate-fade">
        <div className="glass" style={{
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '-4rem',
          position: 'relative',
          zIndex: 5,
        }}>
          {/* Main Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-main)', padding: '0.35rem', borderRadius: 'var(--radius-lg)' }}>
            <button
              onClick={() => setActiveFilter('showing')}
              className="btn"
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.9rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: activeFilter === 'showing' ? 'var(--bg-surface)' : 'transparent',
                color: activeFilter === 'showing' ? 'var(--gold-primary)' : 'var(--text-muted)',
                boxShadow: activeFilter === 'showing' ? 'var(--shadow-sm)' : 'none',
              }}
            >
              Now Showing
            </button>
            <button
              onClick={() => setActiveFilter('upcoming')}
              className="btn"
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.9rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: activeFilter === 'upcoming' ? 'var(--bg-surface)' : 'transparent',
                color: activeFilter === 'upcoming' ? 'var(--gold-primary)' : 'var(--text-muted)',
                boxShadow: activeFilter === 'upcoming' ? 'var(--shadow-sm)' : 'none',
              }}
            >
              Coming Soon
            </button>
          </div>

          {/* Filters Controls Group */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', flex: 1, justifyContent: 'flex-end', minWidth: '280px' }}>
            {/* Search */}
            <div style={{ position: 'relative', width: '220px' }}>
              <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem 1rem 0.5rem 2.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'border-color var(--transition-fast)'
                }}
              />
            </div>

            {/* Language filter */}
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-main)',
                color: 'var(--text-main)',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            >
              <option value="All">All Languages</option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
              <option value="Telugu">Telugu</option>
            </select>

            {/* Format filter */}
            <select
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-main)',
                color: 'var(--text-main)',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            >
              <option value="All">All Formats</option>
              <option value="2D">2D</option>
              <option value="3D">3D</option>
              <option value="IMAX">IMAX</option>
            </select>
          </div>
        </div>
      </div>

      {/* Movies Grid */}
      <div className="container animate-fade">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.75rem' }}>
            {activeFilter === 'showing' ? 'Now In Cinemas' : 'Upcoming Blockbusters'}
          </h2>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            ({filteredMovies.length} {filteredMovies.length === 1 ? 'Movie' : 'Movies'} found in {bookingState.city})
          </span>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="glass flex-center" style={{
            flexDirection: 'column',
            padding: '4rem 2rem',
            borderRadius: 'var(--radius-xl)',
            textAlign: 'center',
            gap: '1rem'
          }}>
            <img src="/assets/Sad.svg" alt="No movies found" style={{ height: '80px', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem' }}>No Movies Found</h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: '400px' }}>
              We couldn't find any movies matching your selection. Try clearing search queries or checking other filters.
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '2.5rem'
          }}>
            {filteredMovies.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleMovieClick(movie)}
                className="card-glow"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%'
                }}
              >
                {/* Poster container */}
                <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '145%', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }}>
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform var(--transition-slow)'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  {/* Rating Badge */}
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 2 }}>
                    <span className="badge badge-gold" style={{ padding: '0.35rem 0.6rem', backdropFilter: 'blur(8px)' }}>
                      ★ {movie.ratingScore}
                    </span>
                  </div>
                  {/* Format overlays */}
                  <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', display: 'flex', gap: '0.35rem', zIndex: 2 }}>
                    {movie.format.map(f => (
                      <span key={f} className="badge" style={{ background: 'rgba(0,0,0,0.6)', color: '#fff', border: 'none', fontSize: '0.7rem' }}>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge" style={{ fontSize: '0.65rem' }}>{movie.language}</span>
                    <span className="badge badge-gold" style={{ fontSize: '0.65rem' }}>{movie.rating}</span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', lineHeight: '1.3' }}>{movie.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{movie.genre.join(' / ')}</p>
                  
                  {activeFilter === 'showing' ? (
                    <button
                      onClick={(e) => handleBookClick(e, movie)}
                      className="btn btn-primary"
                      style={{ width: '100%', marginTop: 'auto', padding: '0.6rem' }}
                    >
                      Book Tickets
                    </button>
                  ) : (
                    <button
                      className="btn btn-secondary"
                      style={{ width: '100%', marginTop: 'auto', padding: '0.6rem', cursor: 'default' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Calendar size={14} /> Releasing {movie.releaseDate.split(',')[0]}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
