import { useState } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import RecipeFinder from './pages/RecipeFinder';

function App() {
  const [page, setPage] = useState('login'); // 'login' | 'signup' | 'app'
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setPage('app');
  };

  const handleSignup = (userData) => {
    setUser(userData);
    setPage('app');
  };

  if (page === 'signup') {
    return <Signup onSignup={handleSignup} onGoLogin={() => setPage('login')} />;
  }

  if (page === 'app') {
    return <RecipeFinder user={user} onLogout={() => { setUser(null); setPage('login'); }} />;
  }

  return <Login onLogin={handleLogin} onGoSignup={() => setPage('signup')} />;
}

export default App;