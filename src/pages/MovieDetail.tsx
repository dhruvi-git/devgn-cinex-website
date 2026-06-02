import React from 'react';
import { useBooking } from '../context/BookingContext';
import { Clock, Star, ChevronLeft } from 'lucide-react';

interface MovieDetailProps {
  onNavigate: (page: string) => void;
}

export const MovieDetail: React.FC<MovieDetailProps> = ({ onNavigate }) => {
  const { bookingState } = useBooking();
  const movie = bookingState.selectedMovie;

  if (!movie) {
    return (
      <div className="container flex-center" style={{ padding: '6rem 2rem', flexDirection: 'column', gap: '1rem' }}>
        <h2>No Movie Selected</h2>
        <button onClick={() => onNavigate('home')} className="btn btn-primary">Go to Home</button>
      </div>
    );
  }

  return (
    <div className="animate-fade" style={{ paddingBottom: '5rem' }}>
      {/* Banner Backdrop */}
      <div style={{
        position: 'relative',
        height: '380px',
        width: '100%',
        backgroundImage: `linear-gradient(to bottom, rgba(7, 8, 10, 0.4) 0%, rgba(7, 8, 10, 0.95) 100%), url(${movie.banner})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'flex-end',
      }}>
        <div className="container">
          <button 
            onClick={() => onNavigate('home')}
            className="btn glass"
            style={{
              position: 'absolute',
              top: '2rem',
              left: '1.5rem',
              color: '#fff',
              border: 'none',
              padding: '0.5rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            <ChevronLeft size={16} /> Back to Movies
          </button>
        </div>
      </div>

      {/* Main details content */}
      <div className="container" style={{ marginTop: '-6rem', position: 'relative', zIndex: 5 }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
        }} className="detail-layout">
          
          {/* Top section: Poster + Summary */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem' }}>
            {/* Poster */}
            <div style={{
              width: '260px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              border: '1.5px solid var(--border-color)',
              flexShrink: 0,
              backgroundColor: 'var(--bg-surface)'
            }}>
              <img src={movie.poster} alt={movie.title} style={{ width: '100%', display: 'block' }} />
            </div>

            {/* Quick Details */}
            <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '0.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                {movie.genre.map(g => (
                  <span key={g} className="badge badge-gold">{g}</span>
                ))}
                <span className="badge">{movie.rating}</span>
              </div>

              <h1 style={{ fontSize: '2.75rem', marginBottom: '0.75rem' }}>{movie.title}</h1>
              
              {/* Stats */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.5rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Star size={20} style={{ color: 'var(--gold-primary)', fill: 'var(--gold-primary)' }} />
                  <span style={{ fontWeight: 700, fontSize: '1.15rem' }}>{movie.ratingScore}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>/10 (Audience Rating)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                  <Clock size={16} />
                  <span>{movie.duration}</span>
                </div>
              </div>

              {/* Movie info list */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '80px 1fr', 
                gap: '0.75rem 1.5rem', 
                padding: '1.25rem', 
                background: 'var(--bg-surface)', 
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-color)',
                marginBottom: '1.5rem'
              }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Director</span>
                <span>{movie.director}</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Languages</span>
                <span>{movie.language}</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Formats</span>
                <span>{movie.format.join(', ')}</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Release</span>
                <span>{movie.releaseDate}</span>
              </div>

              <button 
                onClick={() => onNavigate('booking-flow')} 
                className="btn btn-primary"
                style={{ width: '100%', padding: '1rem', fontSize: '1.05rem' }}
              >
                Book Tickets Now
              </button>
            </div>
          </div>

          {/* Bottom section: Synopsis + Cast */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }} className="bottom-layout">
            {/* Synopsis */}
            <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Synopsis
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem' }}>
                {movie.synopsis}
              </p>
            </div>

            {/* Cast & Crew */}
            <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Starring Cast & Crew
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                {movie.cast.map((actor, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      flex: '1 1 150px',
                      background: 'var(--bg-main)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '1rem',
                      border: '1px solid var(--border-color)',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--bg-surface-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.75rem',
                      boxShadow: 'var(--shadow-sm)'
                    }}>
                      {actor.photo}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{actor.name}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{actor.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .bottom-layout {
            grid-template-columns: 3fr 2fr !important;
          }
        }
      `}</style>
    </div>
  );
};
