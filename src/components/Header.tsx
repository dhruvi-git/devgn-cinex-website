import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useBooking } from '../context/BookingContext';
import { CITIES, BRANCHES_BY_CITY } from '../data/movieData';
import { Sun, Moon, MapPin, Menu, X, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const { theme, toggleTheme } = useTheme();
  const { bookingState, setCity, setCinemaBranch } = useBooking();
  const [showCityModal, setShowCityModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCitySelect = (city: string) => {
    setCity(city);
    // Auto select first branch in that city
    if (BRANCHES_BY_CITY[city] && BRANCHES_BY_CITY[city].length > 0) {
      setCinemaBranch(BRANCHES_BY_CITY[city][0]);
    }
    setShowCityModal(false);
  };

  return (
    <header className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '0.75rem 0',
      transition: 'all var(--transition-normal)',
      borderBottom: '1px solid var(--border-color)'
    }}>
      <div className="container flex-between">
        {/* Logo */}
        <div 
          onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <img 
            src="/assets/icons/devgn_cinex_logo_white.svg" 
            alt="Devgn Cinex Logo" 
            style={{ 
              height: '42px', 
              filter: theme === 'light' ? 'invert(1) sepia(1) saturate(5) hue-rotate(5deg)' : 'none',
              transition: 'filter var(--transition-normal)'
            }}
          />
        </div>

        {/* Desktop Navigation */}
        <nav style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <span 
            onClick={() => onNavigate('home')} 
            style={{ 
              cursor: 'pointer', 
              fontWeight: 600,
              color: currentPage === 'home' ? 'var(--gold-primary)' : 'var(--text-main)',
              transition: 'color var(--transition-fast)'
            }}
          >
            Movies
          </span>
          <span 
            onClick={() => onNavigate('about')} 
            style={{ 
              cursor: 'pointer', 
              fontWeight: 600,
              color: currentPage === 'about' ? 'var(--gold-primary)' : 'var(--text-main)',
              transition: 'color var(--transition-fast)'
            }}
          >
            About Us
          </span>
          <span 
            onClick={() => onNavigate('contact')} 
            style={{ 
              cursor: 'pointer', 
              fontWeight: 600,
              color: currentPage === 'contact' ? 'var(--gold-primary)' : 'var(--text-main)',
              transition: 'color var(--transition-fast)'
            }}
          >
            Contact
          </span>
        </nav>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {/* City Selection Trigger */}
          <button 
            onClick={() => setShowCityModal(!showCityModal)}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            <MapPin size={16} className="gold-text" style={{ filter: 'var(--gold-glow)' }} />
            <span>{bookingState.city}</span>
            <ChevronDown size={14} />
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="btn btn-secondary"
            style={{ padding: '0.5rem', borderRadius: 'var(--radius-full)' }}
          >
            {theme === 'dark' ? <Sun size={18} className="gold-text" /> : <Moon size={18} />}
          </button>

          {/* Burger Menu for Mobile */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="btn btn-secondary mobile-menu-btn"
            style={{ padding: '0.5rem' }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* City Selector Dropdown Modal */}
      {showCityModal && (
        <div className="glass" style={{
          position: 'absolute',
          top: '100%',
          right: '5%',
          width: '280px',
          borderRadius: 'var(--radius-lg)',
          padding: '1rem',
          marginTop: '0.5rem',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>SELECT YOUR CITY</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {CITIES.map((city) => (
              <button
                key={city}
                onClick={() => handleCitySelect(city)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: 'none',
                  background: bookingState.city === city ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                  color: bookingState.city === city ? 'var(--gold-primary)' : 'var(--text-main)',
                  fontWeight: bookingState.city === city ? '700' : '500',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <span>{city}</span>
                {bookingState.city === city && <span className="gold-text">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="glass animate-fade" style={{
          position: 'fixed',
          top: '64px',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 99,
          display: 'flex',
          flexDirection: 'column',
          padding: '2rem',
          gap: '1.5rem',
          borderTop: '1px solid var(--border-color)'
        }}>
          <span 
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            style={{ fontSize: '1.5rem', fontWeight: 700, color: currentPage === 'home' ? 'var(--gold-primary)' : 'var(--text-main)' }}
          >
            Movies
          </span>
          <span 
            onClick={() => { onNavigate('about'); setMobileMenuOpen(false); }}
            style={{ fontSize: '1.5rem', fontWeight: 700, color: currentPage === 'about' ? 'var(--gold-primary)' : 'var(--text-main)' }}
          >
            About Us
          </span>
          <span 
            onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); }}
            style={{ fontSize: '1.5rem', fontWeight: 700, color: currentPage === 'contact' ? 'var(--gold-primary)' : 'var(--text-main)' }}
          >
            Contact
          </span>
        </div>
      )}

      {/* Add media query styling natively via inline styles / global rules helper */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};
