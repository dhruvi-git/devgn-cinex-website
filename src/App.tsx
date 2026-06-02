import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { BookingProvider } from './context/BookingContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { MovieDetail } from './pages/MovieDetail';
import { Booking } from './pages/Booking';
import { Checkout } from './pages/Checkout';
import { AboutUs } from './pages/AboutUs';
import { ContactUs } from './pages/ContactUs';

function MainAppContent() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'movie-detail':
        return <MovieDetail onNavigate={setCurrentPage} />;
      case 'booking-flow':
        return <Booking onNavigate={setCurrentPage} />;
      case 'checkout-page':
        return <Checkout onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <ContactUs />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      <main style={{ flex: 1 }}>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BookingProvider>
        <MainAppContent />
      </BookingProvider>
    </ThemeProvider>
  );
}

export default App;
