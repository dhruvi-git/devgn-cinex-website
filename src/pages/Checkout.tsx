import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { CheckCircle2, Mail, CreditCard, Download, ArrowLeft } from 'lucide-react';

interface CheckoutProps {
  onNavigate: (page: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onNavigate }) => {
  const { bookingState, confirmBooking, resetBooking } = useBooking();
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const movie = bookingState.selectedMovie;
  if (!movie || !bookingState.selectedShowtime || bookingState.selectedSeats.length === 0) {
    return (
      <div className="container flex-center" style={{ padding: '6rem 2rem', flexDirection: 'column', gap: '1rem' }}>
        <h2>Invalid Booking Session</h2>
        <button onClick={() => onNavigate('home')} className="btn btn-primary">Go to Home</button>
      </div>
    );
  }

  const getSeatsTotal = () => {
    return bookingState.selectedSeats.reduce((sum, seatId) => {
      const row = seatId.split('-')[0];
      const price = ['A', 'B'].includes(row) ? 400 : ['C', 'D', 'E', 'F'].includes(row) ? 280 : 180;
      return sum + price;
    }, 0);
  };

  const getSnacksTotal = () => {
    return bookingState.selectedSnacks.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const subtotal = getSeatsTotal() + getSnacksTotal();
  const convenienceFee = Math.round(bookingState.selectedSeats.length * 25);
  const gst = Math.round((subtotal + convenienceFee) * 0.18);
  const totalBeforeDiscount = subtotal + convenienceFee + gst;
  const finalTotal = Math.max(0, totalBeforeDiscount - appliedDiscount);

  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    if (couponCode.toUpperCase() === 'CINEXGOLD') {
      const discount = Math.round(subtotal * 0.15);
      setAppliedDiscount(discount);
      setCouponSuccess(`Success! 15% discount of ₹${discount} applied.`);
    } else {
      setCouponError('Invalid coupon code. Try "CINEXGOLD"');
    }
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const bId = 'DCX-' + Math.floor(100000 + Math.random() * 900000);
      confirmBooking({
        bookingId: bId,
        qrCode: bId,
        movieTitle: movie.title,
        date: bookingState.selectedDate,
        time: bookingState.selectedShowtime!.time,
        seats: bookingState.selectedSeats,
        branch: bookingState.cinemaBranch,
        totalAmount: finalTotal
      });
      setSuccess(true);
    }, 2000);
  };

  const handleFinish = () => {
    resetBooking();
    onNavigate('home');
  };

  if (success && bookingState.finalTicket) {
    const ticket = bookingState.finalTicket;
    return (
      <div className="container animate-fade flex-center" style={{ padding: '3rem 1.5rem 5rem 1.5rem', flexDirection: 'column' }}>
        <div className="glass" style={{
          maxWidth: '480px',
          width: '100%',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          border: '2px solid var(--gold-primary)',
          boxShadow: 'var(--shadow-gold)',
          textAlign: 'center',
          background: 'var(--bg-surface)'
        }}>
          {/* Header success */}
          <div style={{
            background: 'var(--gold-gradient)',
            padding: '2rem 1rem',
            color: 'var(--text-inverse)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <CheckCircle2 size={48} />
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Booking Confirmed!</h2>
            <p style={{ opacity: 0.9 }}>Enjoy your cinematic experience</p>
          </div>

          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Movie details */}
            <div style={{ borderBottom: '1px dashed var(--border-color)', paddingBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.25rem' }}>{ticket.movieTitle}</h3>
              <p className="gold-text" style={{ fontSize: '0.9rem', fontWeight: 700 }}>{ticket.branch}</p>
            </div>

            {/* Ticket Info Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.25rem',
              textAlign: 'left',
              fontSize: '0.9rem',
              borderBottom: '1px dashed var(--border-color)',
              paddingBottom: '1.25rem'
            }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>DATE</span>
                <p style={{ fontWeight: 700, marginTop: '0.15rem' }}>{ticket.date}</p>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>TIME</span>
                <p style={{ fontWeight: 700, marginTop: '0.15rem' }}>{ticket.time}</p>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>SEATS</span>
                <p style={{ fontWeight: 700, marginTop: '0.15rem', color: 'var(--gold-primary)' }}>{ticket.seats.join(', ')}</p>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>BOOKING ID</span>
                <p style={{ fontWeight: 700, marginTop: '0.15rem' }}>{ticket.bookingId}</p>
              </div>
            </div>

            {/* Mock QR Code */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                background: '#ffffff',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                display: 'inline-block',
                boxShadow: 'var(--shadow-md)',
                border: '4px solid #000'
              }}>
                {/* SVG QR Code */}
                <svg width="120" height="120" viewBox="0 0 100 100">
                  <path d="M 10,10 H 30 V 30 H 10 Z" fill="#000"/>
                  <path d="M 15,15 H 25 V 25 H 15 Z" fill="#fff"/>
                  <path d="M 70,10 H 90 V 30 H 70 Z" fill="#000"/>
                  <path d="M 75,15 H 85 V 25 H 75 Z" fill="#fff"/>
                  <path d="M 10,70 H 30 V 90 H 10 Z" fill="#000"/>
                  <path d="M 15,75 H 25 V 85 H 15 Z" fill="#fff"/>
                  {/* Random pixels */}
                  <path d="M 40,10 H 50 V 20 H 40 Z M 55,20 H 65 V 30 H 55 Z M 40,40 H 60 V 60 H 40 Z M 70,40 H 80 V 50 H 70 Z M 80,60 H 90 V 70 H 80 Z M 60,80 H 70 V 90 H 60 Z M 80,80 H 90 V 90 H 80 Z M 45,70 H 55 V 80 H 45 Z" fill="#000"/>
                </svg>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Scan this code at the ticket gate</span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button 
                onClick={() => alert('Downloading ticket PDF with layout details...')}
                className="btn btn-secondary" 
                style={{ flex: 1 }}
              >
                <Download size={16} /> Download
              </button>
              <button onClick={handleFinish} className="btn btn-primary" style={{ flex: 1 }}>
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade" style={{ padding: '2rem 1.5rem 5rem 1.5rem' }}>
      {/* Processing Loader */}
      {isProcessing && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999,
          gap: '1.5rem',
          color: '#fff'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: '4px solid rgba(212, 175, 55, 0.2)',
            borderTopColor: 'var(--gold-primary)',
            animation: 'spin 1s linear infinite'
          }} />
          <h3 style={{ fontSize: '1.25rem' }}>Securing booking session... Please wait</h3>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {/* Header back link */}
      <button 
        onClick={() => onNavigate('booking-flow')}
        className="btn btn-secondary"
        style={{ marginBottom: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
      >
        <ArrowLeft size={16} /> Back to Selection
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }} className="checkout-layout">
        {/* Left Form: Customer Details & Payment */}
        <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Form: Customer Details */}
          <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={20} className="gold-text" /> 1. Customer Information
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>FULL NAME</label>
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

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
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
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>MOBILE NUMBER</label>
                  <input
                    required
                    type="tel"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
              </div>
            </div>
          </div>

          {/* Form: Payment Method Selection */}
          <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} className="gold-text" /> 2. Select Payment Method
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '2px solid',
                  borderColor: paymentMethod === 'upi' ? 'var(--gold-primary)' : 'var(--border-color)',
                  background: paymentMethod === 'upi' ? 'rgba(212, 175, 55, 0.05)' : 'transparent',
                  color: 'var(--text-main)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all var(--transition-fast)'
                }}
              >
                📱 UPI (GPay / PhonePe / Paytm)
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '2px solid',
                  borderColor: paymentMethod === 'card' ? 'var(--gold-primary)' : 'var(--border-color)',
                  background: paymentMethod === 'card' ? 'rgba(212, 175, 55, 0.05)' : 'transparent',
                  color: 'var(--text-main)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all var(--transition-fast)'
                }}
              >
                💳 Credit / Debit Card
              </button>
            </div>

            {paymentMethod === 'upi' ? (
              <div style={{ padding: '1rem', background: 'var(--bg-surface-secondary)', borderRadius: 'var(--radius-md)', fontSize: '0.9rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>You will need to scan or input a UPI address inside the gateway step to complete payments instantly.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                  type="text"
                  placeholder="Card Number (4000 1234 5678 9010)"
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
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input type="text" placeholder="MM/YY" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'var(--bg-surface-secondary)', color: 'var(--text-main)', outline: 'none' }} />
                  <input type="text" placeholder="CVV" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'var(--bg-surface-secondary)', color: 'var(--text-main)', outline: 'none' }} />
                </div>
              </div>
            )}
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>
            Pay Securely ₹{finalTotal}
          </button>
        </form>

        {/* Right Details Card */}
        <div style={{ position: 'sticky', top: '90px', height: 'fit-content' }}>
          <div className="glass" style={{
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            border: '1.5px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}>
            <h3 style={{ fontSize: '1.2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              Final Receipt
            </h3>

            {/* Movie Info */}
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{movie.title}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{bookingState.cinemaBranch}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{bookingState.selectedDate} • {bookingState.selectedShowtime?.time}</p>
            </div>

            {/* Calculations Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Seat Booking Charge ({bookingState.selectedSeats.length} seats):</span>
                <span>₹{getSeatsTotal()}</span>
              </div>
              
              {getSnacksTotal() > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Gourmet Snacks pre-order:</span>
                  <span>₹{getSnacksTotal()}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Convenience Fee:</span>
                <span>₹{convenienceFee}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>GST & Local Tax (18%):</span>
                <span>₹{gst}</span>
              </div>
              {appliedDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981', fontWeight: 600 }}>
                  <span>Promo discount:</span>
                  <span>-₹{appliedDiscount}</span>
                </div>
              )}
            </div>

            {/* Promo Codes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>PROMO CODE</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="CINEXGOLD"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.5rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-main)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                >
                  Apply
                </button>
              </div>
              {couponError && <span style={{ fontSize: '0.75rem', color: '#ef4444' }}>{couponError}</span>}
              {couponSuccess && <span style={{ fontSize: '0.75rem', color: '#10b981' }}>{couponSuccess}</span>}
            </div>

            {/* Grand Total */}
            <div style={{
              borderTop: '1.5px solid var(--border-color)',
              paddingTop: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontWeight: 800 }}>Grand Total</span>
              <span className="gold-text" style={{ fontWeight: 800, fontSize: '1.6rem', filter: 'var(--gold-glow)' }}>
                ₹{finalTotal}
              </span>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .checkout-layout {
            grid-template-columns: 2fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
