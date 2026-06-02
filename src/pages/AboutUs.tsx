import React from 'react';
import { Film, Award, Users } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <div className="container animate-fade" style={{ padding: '3rem 1.5rem 5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
      
      {/* Intro */}
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>ABOUT DEVGN CINEX</span>
        <h1 style={{ fontSize: '2.75rem', marginBottom: '1.25rem' }}>Redefining the Multiplex Experience</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.7' }}>
          Formerly known as **NY Cinemas**, Devgn Cinex is the premium multiplex chain founded by actor Ajay Devgn in partnership with the Vishwa Samudra Group. With a strong commitment to quality and cutting-edge projection technology, we bring international cinema standards directly to towns and metros across India.
        </p>
      </div>

      {/* Grid of Values */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem'
      }}>
        <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-lg)', background: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifySelf: 'start', justifyContent: 'center', color: 'var(--gold-primary)' }}>
            <Film size={24} />
          </div>
          <h3 style={{ fontSize: '1.25rem' }}>Premium Screenings</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            RGB laser projection, IMAX screens, and Dolby Atmos audio systems ensure crystal-clear picture and thunderous acoustics.
          </p>
        </div>

        <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-lg)', background: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifySelf: 'start', justifyContent: 'center', color: 'var(--gold-primary)' }}>
            <Award size={24} />
          </div>
          <h3 style={{ fontSize: '1.25rem' }}>Curated Comfort</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Ergonomically designed recliners, prime lounges, and spacious legroom make every screening a relaxing event.
          </p>
        </div>

        <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-lg)', background: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifySelf: 'start', justifyContent: 'center', color: 'var(--gold-primary)' }}>
            <Users size={24} />
          </div>
          <h3 style={{ fontSize: '1.25rem' }}>Gourmet Menu</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Chef-crafted popcorn flavours, hot sliders, cheese nachos, and chilled beverage pairings, delivered to your seats.
          </p>
        </div>
      </div>

      {/* History and corporate details */}
      <div className="glass" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifySelf: 'center', justifyContent: 'center', gap: '1.25rem' }}>
          <h2 style={{ fontSize: '1.8rem' }}>The Vision of Devgn Cinex</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Our brand name encapsulates a deep-rooted love for storytelling and visual artistry. Under Ajay Devgn’s guidance, we aim to bridge the gap between premium metro cinemas and regional centers, ensuring every citizen has access to the high-definition silver screen.
          </p>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            We work extensively with the Vishwa Samudra Group to expand our footprint in tier-1, tier-2 and tier-3 cities, combining regional warmth with international infrastructure.
          </p>
        </div>
        <div style={{
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 100%), url("/banners/e7e1f15f-3c77-4e8f-bbd8-7e217ccde086.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '280px'
        }} />
      </div>

      {/* About the Developer / About Me Section */}
      <div style={{
        marginTop: '2rem',
        borderTop: '2px solid var(--border-color)',
        paddingTop: '3.5rem'
      }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
          <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>DEVELOPER PROFILE</span>
          <h2 style={{ fontSize: '2.25rem' }}>About the Developer</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Meet the developer behind this interactive ticketing system.
          </p>
        </div>

        <div className="glass" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          border: '1.5px solid var(--gold-primary)',
          boxShadow: 'var(--shadow-gold)'
        }}>
          {/* Left Column: Bio */}
          <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', justifySelf: 'center', justifyContent: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Dhruvi</h3>
              <p className="gold-text" style={{ fontSize: '1rem', fontWeight: 700, marginTop: '0.25rem' }}>Full Stack Engineer & Web Designer</p>
            </div>
            
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '0.98rem' }}>
              I am a passionate computer science student specializing in modern frontend architectures, responsive web interfaces, and interactive software systems.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '0.98rem' }}>
              This application was built as a demonstration project, recreating Ajay Devgn's **Devgn Cinex** web interface from scratch. It integrates a simulated state machine, dynamic movie contexts, and theme states for a premium entertainment experience.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className="badge" style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-surface-secondary)' }}>React</span>
              <span className="badge" style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-surface-secondary)' }}>TypeScript</span>
              <span className="badge" style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-surface-secondary)' }}>Vite</span>
              <span className="badge" style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-surface-secondary)' }}>Responsive Design</span>
              <span className="badge" style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-surface-secondary)' }}>State Management</span>
            </div>
          </div>

          {/* Right Column: Project Highlights / Github */}
          <div style={{ 
            padding: '3rem', 
            background: 'var(--bg-surface-secondary)', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center',
            gap: '1.5rem',
            borderLeft: '1px solid var(--border-color)'
          }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Project Details</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-main)', color: 'var(--gold-primary)' }}>
                  💻
                </div>
                <div>
                  <h5 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Premium Micro-animations</h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.15rem' }}>Sleek gradients, dynamic theme toggles, and responsive drawers.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-main)', color: 'var(--gold-primary)' }}>
                  🎟️
                </div>
                <div>
                  <h5 style={{ fontWeight: 700, fontSize: '0.95rem' }}>End-to-End Ticketing</h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.15rem' }}>Interactive seat layouts (Classic, Prime, Recliner) + pre-ordered snacks checkout.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-main)', color: 'var(--gold-primary)' }}>
                  🛡️
                </div>
                <div>
                  <h5 style={{ fontWeight: 700, fontSize: '0.95rem' }}>Clean Code Structure</h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.15rem' }}>Zero compilation warnings, strict type safety, and clean separation of concerns.</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => alert('Opening project repository...')} 
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem' }}
            >
              View GitHub Profile
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
