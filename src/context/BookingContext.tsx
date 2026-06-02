import React, { createContext, useContext, useState } from 'react';

export interface Movie {
  id: string;
  title: string;
  poster: string;
  banner: string;
  synopsis: string;
  genre: string[];
  duration: string;
  language: string;
  format: string[]; // ['2D', '3D', 'IMAX']
  rating: string; // 'U', 'UA', 'A'
  ratingScore: number; // e.g. 8.7
  cast: { name: string; role: string; photo: string }[];
  director: string;
  releaseDate: string;
}

export interface Showtime {
  id: string;
  time: string;
  format: string; // '2D' | '3D' | 'IMAX'
  priceClass: 'Classic' | 'Prime' | 'Recliner';
  price: number;
}

export interface Snack {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'popcorn' | 'drink' | 'combo' | 'snack';
  quantity: number;
}

interface BookingState {
  city: string;
  cinemaBranch: string;
  selectedMovie: Movie | null;
  selectedDate: string;
  selectedShowtime: Showtime | null;
  selectedSeats: string[]; // e.g. ['A-5', 'A-6']
  selectedSnacks: Snack[];
  finalTicket: {
    bookingId: string;
    qrCode: string;
    movieTitle: string;
    date: string;
    time: string;
    seats: string[];
    branch: string;
    totalAmount: number;
  } | null;
}

interface BookingContextType {
  bookingState: BookingState;
  setCity: (city: string) => void;
  setCinemaBranch: (branch: string) => void;
  selectMovie: (movie: Movie | null) => void;
  selectDate: (date: string) => void;
  selectShowtime: (showtime: Showtime | null) => void;
  toggleSeat: (seatId: string) => void;
  clearSeats: () => void;
  updateSnackQuantity: (snackId: string, delta: number) => void;
  clearSnacks: () => void;
  confirmBooking: (bookingDetails: BookingState['finalTicket']) => void;
  resetBooking: () => void;
}

const initialBookingState: BookingState = {
  city: 'Mumbai',
  cinemaBranch: 'Devgn Cinex: Nexus Seawoods, Navi Mumbai',
  selectedMovie: null,
  selectedDate: '',
  selectedShowtime: null,
  selectedSeats: [],
  selectedSnacks: [],
  finalTicket: null,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookingState, setBookingState] = useState<BookingState>(initialBookingState);

  const setCity = (city: string) => {
    setBookingState(prev => ({ ...prev, city, selectedSeats: [], selectedShowtime: null, selectedSnacks: [] }));
  };

  const setCinemaBranch = (cinemaBranch: string) => {
    setBookingState(prev => ({ ...prev, cinemaBranch, selectedSeats: [], selectedShowtime: null, selectedSnacks: [] }));
  };

  const selectMovie = (selectedMovie: Movie | null) => {
    setBookingState(prev => ({ ...prev, selectedMovie, selectedSeats: [], selectedShowtime: null, selectedSnacks: [] }));
  };

  const selectDate = (selectedDate: string) => {
    setBookingState(prev => ({ ...prev, selectedDate, selectedSeats: [], selectedShowtime: null, selectedSnacks: [] }));
  };

  const selectShowtime = (selectedShowtime: Showtime | null) => {
    setBookingState(prev => ({ ...prev, selectedShowtime, selectedSeats: [] }));
  };

  const toggleSeat = (seatId: string) => {
    setBookingState(prev => {
      const seats = prev.selectedSeats.includes(seatId)
        ? prev.selectedSeats.filter(s => s !== seatId)
        : [...prev.selectedSeats, seatId];
      return { ...prev, selectedSeats: seats };
    });
  };

  const clearSeats = () => {
    setBookingState(prev => ({ ...prev, selectedSeats: [] }));
  };

  const updateSnackQuantity = (snackId: string, delta: number) => {
    setBookingState(prev => {
      const existing = prev.selectedSnacks.find(s => s.id === snackId);
      let updatedSnacks: Snack[] = [];

      if (existing) {
        updatedSnacks = prev.selectedSnacks.map(s => {
          if (s.id === snackId) {
            const newQty = Math.max(0, s.quantity + delta);
            return { ...s, quantity: newQty };
          }
          return s;
        }).filter(s => s.quantity > 0);
      } else if (delta > 0) {
        const defaultSnacksList: Omit<Snack, 'quantity'>[] = [
          { id: ' popcorn-large', name: 'Caramel Gold Popcorn (Large)', price: 290, image: '🍿', category: 'popcorn' },
          { id: 'popcorn-med', name: 'Salted Popcorn (Medium)', price: 220, image: '🍿', category: 'popcorn' },
          { id: 'coke-large', name: 'Ice Cold Cola (Large)', price: 180, image: '🥤', category: 'drink' },
          { id: 'nachos', name: 'Cheese Nachos with Salsa', price: 240, image: '🌮', category: 'snack' },
          { id: 'combo-max', name: 'Blockbuster Combo (Large Popcorn + 2 Drinks)', price: 540, image: '🍔', category: 'combo' },
        ];
        const snackTemplate = defaultSnacksList.find(s => s.id === snackId);
        if (snackTemplate) {
          updatedSnacks = [...prev.selectedSnacks, { ...snackTemplate, quantity: delta }];
        } else {
          updatedSnacks = prev.selectedSnacks;
        }
      } else {
        updatedSnacks = prev.selectedSnacks;
      }

      return { ...prev, selectedSnacks: updatedSnacks };
    });
  };

  const clearSnacks = () => {
    setBookingState(prev => ({ ...prev, selectedSnacks: [] }));
  };

  const confirmBooking = (finalTicket: BookingState['finalTicket']) => {
    setBookingState(prev => ({ ...prev, finalTicket }));
  };

  const resetBooking = () => {
    setBookingState(prev => ({
      ...initialBookingState,
      city: prev.city,
      cinemaBranch: prev.cinemaBranch,
    }));
  };

  return (
    <BookingContext.Provider
      value={{
        bookingState,
        setCity,
        setCinemaBranch,
        selectMovie,
        selectDate,
        selectShowtime,
        toggleSeat,
        clearSeats,
        updateSnackQuantity,
        clearSnacks,
        confirmBooking,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
