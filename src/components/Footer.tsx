import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 2rem 0',
      marginTop: 'auto',
      transition: 'all var(--transition-normal)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <img 
                src="/assets/icons/devgn_cinex_logo_white.svg" 
                alt="Devgn Cinex Logo" 
                style={{ height: '36px' }}
              />
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              Experience cinema like never before. Devgn Cinex multiplex chain brings state-of-the-art projection, immersive 3D/Dolby Atmos audio, and absolute comfort to movie-goers across India.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {/* Social links using custom inline SVG shapes for 100% robust compilation */}
              <a href="#" className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: 'var(--radius-full)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: 'var(--radius-full)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: 'var(--radius-full)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: 'var(--radius-full)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '1.25rem', fontSize: '1.1rem' }}>Explore</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Now Showing</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Upcoming Movies</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Cinemas & Locations</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>F&B Pre-order</a></li>
            </ul>
          </div>

          {/* Terms & Corporate */}
          <div>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '1.25rem', fontSize: '1.1rem' }}>Terms & Policies</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Terms & Conditions</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Privacy Policy</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Refund Policy</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>FAQs</a></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '1.25rem', fontSize: '1.1rem' }}>Subscribe to CineMail</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: '1.5' }}>
              Get weekly updates on new releases, blockbuster offers, and exclusive multiplex event screenings.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="email" 
                placeholder="Enter email address" 
                style={{
                  flex: 1,
                  padding: '0.6rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />
              <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>Join</button>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.85rem'
        }}>
          © {new Date().getFullYear()} Devgn Cinex Multiplex Chain. All rights reserved. Created in partnership with Vishwa Samudra Group.
        </div>
      </div>
    </footer>
  );
};
