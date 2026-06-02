import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';

export const ContactUs: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) return;
    setTimeout(() => {
      setName('');
      setEmail('');
      setMsg('');
      alert('Message sent successfully! Our support representative will contact you in 24 hours.');
    }, 1000);
  };

  return (
    <div className="container animate-fade" style={{ padding: '3rem 1.5rem 5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>CONTACT US</span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Get in Touch</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Have any queries regarding bulk ticket bookings, screen advertising, multiplex event spaces, or feedback? Send us a message!
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2.5rem'
      }}>
        {/* Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(212, 175, 55, 0.1)', color: 'var(--gold-primary)' }}>
              <Phone size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Corporate Helpline</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>+91 22 6670 9999 (Mon - Sat, 10 AM - 6 PM)</p>
            </div>
          </div>

          <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(212, 175, 55, 0.1)', color: 'var(--gold-primary)' }}>
              <Mail size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Customer Support</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>support@devgncinex.co.in</p>
            </div>
          </div>

          <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(212, 175, 55, 0.1)', color: 'var(--gold-primary)' }}>
              <MapPin size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Corporate Office</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Vishwa Samudra Tower, Banjara Hills, Hyderabad, India</p>
            </div>
          </div>

          {/* FAQ link banner */}
          <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', background: 'rgba(212, 175, 55, 0.03)', border: '1px solid rgba(212, 175, 55, 0.1)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '1rem' }}>
              <HelpCircle size={18} className="gold-text" /> Refund Policy
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              Show tickets booked online can be cancelled up to 2 hours before showtime. 75% refund is credited back to your original source of payment within 3-5 working days.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-xl)' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Send Us a Message</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>YOUR NAME</label>
              <input
                required
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-surface-secondary)',
                  color: 'var(--text-main)',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>EMAIL ADDRESS</label>
              <input
                required
                type="email"
                placeholder="johndoe@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-surface-secondary)',
                  color: 'var(--text-main)',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>MESSAGE</label>
              <textarea
                required
                rows={4}
                placeholder="Type your message here..."
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-surface-secondary)',
                  color: 'var(--text-main)',
                  outline: 'none',
                  resize: 'vertical'
                }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem', width: '100%' }}>
              <Send size={16} /> Send Message
            </button>
          </form>
        </div>
      </div>

    </div>
  );
};
