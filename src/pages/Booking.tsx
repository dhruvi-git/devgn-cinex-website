import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { SHOWTIMES_DATA, SNACKS } from '../data/movieData';
import { Calendar, Armchair, ChevronRight, ChevronLeft, ShoppingBag, Plus, Minus } from 'lucide-react';

interface BookingProps {
  onNavigate: (page: string) => void;
}

export const Booking: React.FC<BookingProps> = ({ onNavigate }) => {
  const { 
    bookingState, 
    selectDate, 
    selectShowtime, 
    toggleSeat, 
    clearSeats,
    updateSnackQuantity,
    clearSnacks
  } = useBooking();

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Date & Showtime, 2: Seat Selection, 3: F&B
  const movie = bookingState.selectedMovie;

  if (!movie) {
    return (
      <div className="container flex-center" style={{ padding: '6rem 2rem', flexDirection: 'column', gap: '1rem' }}>
        <h2>No Movie Selected</h2>
        <button onClick={() => onNavigate('home')} className="btn btn-primary">Go to Home</button>
      </div>
    );
  }

  // Generate next 7 dates for selector
  const getDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        fullDate: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        dayStr: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        numStr: d.toLocaleDateString('en-IN', { day: 'numeric' }),
        monthStr: d.toLocaleDateString('en-IN', { month: 'short' })
      });
    }
    return dates;
  };
  const bookingDates = getDates();

  // Set initial date if not set
  useEffect(() => {
    if (!bookingState.selectedDate) {
      const dates = getDates();
      if (dates.length > 0) {
        selectDate(dates[0].fullDate);
      }
    }
  }, [bookingState.selectedDate, selectDate]);

  // Seat Configuration
  // 3 Classes: Recliner (Row A-B, 400 INR), Prime (Row C-F, 280 INR), Classic (Row G-J, 180 INR)
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 12;

  // Mock occupied seats
  const occupiedSeats = ['A-3', 'A-4', 'C-6', 'C-7', 'E-1', 'E-2', 'F-10', 'H-5', 'H-6', 'J-11', 'J-12'];

  const getSeatClass = (row: string) => {
    if (['A', 'B'].includes(row)) return 'Recliner';
    if (['C', 'D', 'E', 'F'].includes(row)) return 'Prime';
    return 'Classic';
  };

  const getSeatPrice = (row: string) => {
    const sClass = getSeatClass(row);
    if (sClass === 'Recliner') return 400;
    if (sClass === 'Prime') return 280;
    return 180;
  };

  const getSeatsTotal = () => {
    return bookingState.selectedSeats.reduce((sum, seatId) => {
      const row = seatId.split('-')[0];
      return sum + getSeatPrice(row);
    }, 0);
  };

  const getSnacksTotal = () => {
    return bookingState.selectedSnacks.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleNextStep = () => {
    if (step === 1 && bookingState.selectedShowtime) {
      setStep(2);
    } else if (step === 2 && bookingState.selectedSeats.length > 0) {
      setStep(3);
    } else if (step === 3) {
      onNavigate('checkout-page');
    }
  };

  const handleBackStep = () => {
    if (step === 2) {
      setStep(1);
      clearSeats();
    } else if (step === 3) {
      setStep(2);
      clearSnacks();
    }
  };

  return (
    <div className="container animate-fade" style={{ padding: '2rem 1.5rem 5rem 1.5rem' }}>
      
      {/* Step Progress Tracker */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        marginBottom: '3rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: 'var(--radius-full)',
            background: step >= 1 ? 'var(--gold-gradient)' : 'var(--bg-surface-secondary)',
            color: step >= 1 ? 'var(--text-inverse)' : 'var(--text-muted)',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.85rem'
          }}>1</div>
          <span style={{ fontWeight: step === 1 ? '700' : '500', color: step === 1 ? 'var(--gold-primary)' : 'var(--text-muted)' }}>Showtime</span>
        </div>
        <div style={{ width: '40px', height: '2px', background: step >= 2 ? 'var(--gold-primary)' : 'var(--border-color)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: 'var(--radius-full)',
            background: step >= 2 ? 'var(--gold-gradient)' : 'var(--bg-surface-secondary)',
            color: step >= 2 ? 'var(--text-inverse)' : 'var(--text-muted)',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.85rem'
          }}>2</div>
          <span style={{ fontWeight: step === 2 ? '700' : '500', color: step === 2 ? 'var(--gold-primary)' : 'var(--text-muted)' }}>Seats</span>
        </div>
        <div style={{ width: '40px', height: '2px', background: step >= 3 ? 'var(--gold-primary)' : 'var(--border-color)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: 'var(--radius-full)',
            background: step >= 3 ? 'var(--gold-gradient)' : 'var(--bg-surface-secondary)',
            color: step >= 3 ? 'var(--text-inverse)' : 'var(--text-muted)',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.85rem'
          }}>3</div>
          <span style={{ fontWeight: step === 3 ? '700' : '500', color: step === 3 ? 'var(--gold-primary)' : 'var(--text-muted)' }}>F&B Add-ons</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }} className="booking-layout">
        
        {/* Left Side: Dynamic Step Interface */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* STEP 1: Date & Showtime Picker */}
          {step === 1 && (
            <div className="glass animate-fade" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={20} className="gold-text" /> 1. Select Date & Showtime
              </h2>
              
              {/* Date horizontal scroller */}
              <h3 style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 600 }}>SELECT DATE</h3>
              <div style={{
                display: 'flex',
                gap: '0.75rem',
                overflowX: 'auto',
                paddingBottom: '1rem',
                marginBottom: '2rem'
              }}>
                {bookingDates.map((dateObj) => (
                  <button
                    key={dateObj.fullDate}
                    onClick={() => selectDate(dateObj.fullDate)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      padding: '0.75rem 1.25rem',
                      borderRadius: 'var(--radius-lg)',
                      border: '1.5px solid',
                      borderColor: bookingState.selectedDate === dateObj.fullDate ? 'var(--gold-primary)' : 'var(--border-color)',
                      background: bookingState.selectedDate === dateObj.fullDate ? 'rgba(212, 175, 55, 0.1)' : 'var(--bg-surface-secondary)',
                      color: bookingState.selectedDate === dateObj.fullDate ? 'var(--gold-primary)' : 'var(--text-main)',
                      cursor: 'pointer',
                      minWidth: '80px',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>{dateObj.dayStr}</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{dateObj.numStr}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{dateObj.monthStr}</span>
                  </button>
                ))}
              </div>

              {/* Showtimes Grid */}
              <h3 style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 600 }}>AVAILABLE SHOWS</h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                gap: '1rem'
              }}>
                {SHOWTIMES_DATA.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => selectShowtime(st)}
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid',
                      borderColor: bookingState.selectedShowtime?.id === st.id ? 'var(--gold-primary)' : 'var(--border-color)',
                      background: bookingState.selectedShowtime?.id === st.id ? 'rgba(212, 175, 55, 0.1)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: bookingState.selectedShowtime?.id === st.id ? 'var(--gold-primary)' : 'var(--text-main)' }}>
                      {st.time}
                    </span>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      <span className="badge" style={{ fontSize: '0.6rem', padding: '0.1rem 0.3rem' }}>{st.format}</span>
                      <span className="badge badge-gold" style={{ fontSize: '0.6rem', padding: '0.1rem 0.3rem' }}>₹{st.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Interactive Seat Grid */}
          {step === 2 && (
            <div className="glass animate-fade" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Armchair size={20} className="gold-text" /> 2. Choose Seats
              </h2>

              {/* Theater Screen Visualizer */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem', width: '100%' }}>
                <div style={{
                  width: '80%',
                  height: '8px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--gold-gradient)',
                  boxShadow: '0 4px 20px rgba(212, 175, 55, 0.8)',
                  marginBottom: '0.75rem'
                }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.2em' }}>SCREEN THIS WAY</span>
              </div>

              {/* Grid Scrollable Wrapper */}
              <div style={{ overflowX: 'auto', width: '100%', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '480px', alignItems: 'center' }}>
                  {rows.map((row) => (
                    <div key={row} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      {/* Row Label */}
                      <span style={{ width: '20px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{row}</span>
                      
                      {/* Seats */}
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        {Array.from({ length: seatsPerRow }).map((_, idx) => {
                          const seatNum = idx + 1;
                          const seatId = `${row}-${seatNum}`;
                          const isOccupied = occupiedSeats.includes(seatId);
                          const isSelected = bookingState.selectedSeats.includes(seatId);

                          let bgColor = 'var(--status-available)';
                          let borderClr = 'var(--border-color)';
                          let textClr = 'var(--text-main)';

                          if (isOccupied) {
                            bgColor = 'var(--status-occupied)';
                            textClr = 'var(--text-muted)';
                          } else if (isSelected) {
                            bgColor = 'var(--status-selected)';
                            borderClr = 'var(--gold-primary)';
                            textClr = 'var(--status-text-selected)';
                          }

                          return (
                            <button
                              key={seatNum}
                              disabled={isOccupied}
                              onClick={() => toggleSeat(seatId)}
                              style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: 'var(--radius-sm)',
                                border: `1px solid ${borderClr}`,
                                background: bgColor,
                                color: textClr,
                                fontSize: '0.7rem',
                                fontWeight: 700,
                                cursor: isOccupied ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all var(--transition-fast)',
                                opacity: isOccupied ? 0.35 : 1
                              }}
                            >
                              {seatNum}
                            </button>
                          );
                        })}
                      </div>

                      {/* Row Label */}
                      <span style={{ width: '20px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-muted)', textAlign: 'right' }}>{row}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grid Legend */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '2rem',
                marginTop: '2rem',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1.5rem',
                flexWrap: 'wrap'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '16px', height: '16px', background: 'var(--status-available)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }} />
                  <span style={{ fontSize: '0.85rem' }}>Available</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '16px', height: '16px', background: 'var(--status-selected)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--gold-primary)' }} />
                  <span style={{ fontSize: '0.85rem' }}>Selected</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '16px', height: '16px', background: 'var(--status-occupied)', borderRadius: 'var(--radius-sm)', opacity: 0.35 }} />
                  <span style={{ fontSize: '0.85rem' }}>Occupied</span>
                </div>
              </div>

              {/* Pricing breakdown info */}
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'rgba(212, 175, 55, 0.05)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}>
                <span><strong>Recliner</strong> (A-B): ₹400</span>
                <span><strong>Prime</strong> (C-F): ₹280</span>
                <span><strong>Classic</strong> (G-J): ₹180</span>
              </div>
            </div>
          )}

          {/* STEP 3: Food & Beverage Pre-order Menu */}
          {step === 3 && (
            <div className="glass animate-fade" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShoppingBag size={20} className="gold-text" /> 3. Add Gourmet Snacks
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {SNACKS.map((snack) => {
                  const currentQty = bookingState.selectedSnacks.find(s => s.id === snack.id)?.quantity || 0;
                  return (
                    <div
                      key={snack.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '1.25rem',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-lg)',
                        gap: '1rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                        <span style={{ fontSize: '2.5rem' }}>{snack.image}</span>
                        <div>
                          <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{snack.name}</h4>
                          <span className="gold-text" style={{ fontSize: '0.95rem', fontWeight: 600 }}>₹{snack.price}</span>
                        </div>
                      </div>

                      {/* Quantity Selector */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--bg-surface-secondary)', padding: '0.35rem', borderRadius: 'var(--radius-md)' }}>
                        <button
                          onClick={() => updateSnackQuantity(snack.id, -1)}
                          className="btn"
                          disabled={currentQty === 0}
                          style={{
                            padding: '0.25rem',
                            minWidth: '24px',
                            minHeight: '24px',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            background: 'var(--bg-main)',
                            color: currentQty === 0 ? 'var(--text-muted)' : 'var(--text-main)',
                            cursor: currentQty === 0 ? 'not-allowed' : 'pointer'
                          }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontWeight: 700, width: '20px', textAlign: 'center' }}>{currentQty}</span>
                        <button
                          onClick={() => updateSnackQuantity(snack.id, 1)}
                          className="btn"
                          style={{
                            padding: '0.25rem',
                            minWidth: '24px',
                            minHeight: '24px',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            background: 'var(--bg-main)',
                            color: 'var(--text-main)',
                            cursor: 'pointer'
                          }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            {step > 1 && (
              <button onClick={handleBackStep} className="btn btn-secondary" style={{ padding: '0.85rem 1.5rem' }}>
                <ChevronLeft size={16} /> Back
              </button>
            )}
            <button
              onClick={handleNextStep}
              disabled={(step === 1 && !bookingState.selectedShowtime) || (step === 2 && bookingState.selectedSeats.length === 0)}
              className="btn btn-primary"
              style={{
                flex: 1,
                padding: '0.85rem',
                opacity: ((step === 1 && !bookingState.selectedShowtime) || (step === 2 && bookingState.selectedSeats.length === 0)) ? 0.5 : 1,
                cursor: ((step === 1 && !bookingState.selectedShowtime) || (step === 2 && bookingState.selectedSeats.length === 0)) ? 'not-allowed' : 'pointer'
              }}
            >
              {step === 3 ? 'Proceed to Checkout' : 'Continue'} <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Side: Order Summary Card */}
        <div style={{ position: 'sticky', top: '90px', height: 'fit-content' }}>
          <div className="glass" style={{
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            border: '1.5px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
          }}>
            <h3 style={{ fontSize: '1.2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              Booking Summary
            </h3>

            {/* Movie Info */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <img src={movie.poster} alt={movie.title} style={{ width: '64px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{movie.title}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{movie.language} • {movie.format.join('/')}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', fontWeight: 600, marginTop: '0.15rem' }}>{bookingState.cinemaBranch.split(':')[1] || bookingState.cinemaBranch}</p>
              </div>
            </div>

            {/* Date and Time Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem', background: 'var(--bg-surface-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Date:</span>
                <span style={{ fontWeight: 600 }}>{bookingState.selectedDate || 'Select Date'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Showtime:</span>
                <span style={{ fontWeight: 600 }}>{bookingState.selectedShowtime?.time || 'Select Showtime'}</span>
              </div>
            </div>

            {/* Ticket/Seat Details */}
            {bookingState.selectedSeats.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Seats ({bookingState.selectedSeats.length}):</span>
                  <span style={{ fontWeight: 600 }}>{bookingState.selectedSeats.join(', ')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Seat Price:</span>
                  <span style={{ fontWeight: 600 }}>₹{getSeatsTotal()}</span>
                </div>
              </div>
            )}

            {/* F&B Selection Details */}
            {bookingState.selectedSnacks.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px dashed var(--border-color)', paddingTop: '0.75rem', fontSize: '0.85rem' }}>
                <h5 style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Gourmet Snacks:</h5>
                {bookingState.selectedSnacks.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{item.name} (x{item.quantity})</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Total Calculation */}
            <div style={{
              borderTop: '1.5px solid var(--border-color)',
              paddingTop: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Amount</span>
              <span className="gold-text" style={{ fontWeight: 800, fontSize: '1.5rem', filter: 'var(--gold-glow)' }}>
                ₹{getSeatsTotal() + getSnacksTotal()}
              </span>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .booking-layout {
            grid-template-columns: 2fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
