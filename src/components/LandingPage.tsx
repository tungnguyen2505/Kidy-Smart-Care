import { useState } from 'react';
import { Home } from './pages/Home';
import { Booking } from './pages/Booking';
import { TripStatus } from './pages/TripStatus';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Navigation } from './Navigation';
import { LoginDialog } from './LoginDialog';

export type Page = 'home' | 'booking' | 'trip-status' | 'about' | 'contact';

interface LandingPageProps {
  onLogin: (userType: 'parent' | 'driver' | 'admin') => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleLogin = (userType: 'parent' | 'driver' | 'admin') => {
    setIsLoginOpen(false);
    onLogin(userType);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onLoginClick={() => setIsLoginOpen(true)}
      />
      
      <main>
        {currentPage === 'home' && <Home onGetStarted={() => setIsLoginOpen(true)} />}
        {currentPage === 'booking' && <Booking />}
        {currentPage === 'trip-status' && <TripStatus />}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
      </main>

      <LoginDialog 
        open={isLoginOpen} 
        onOpenChange={setIsLoginOpen}
        onLogin={handleLogin}
      />
    </div>
  );
}
