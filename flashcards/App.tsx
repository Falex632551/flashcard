
import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import FlashcardApp from './components/FlashcardApp';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user was previously logged in
    const storedLoginStatus = localStorage.getItem('isLoggedIn');
    if (storedLoginStatus === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {isLoggedIn ? <FlashcardApp onLogout={handleLogout} /> : <LoginScreen onLogin={handleLogin} />}
    </div>
  );
}

export default App;
