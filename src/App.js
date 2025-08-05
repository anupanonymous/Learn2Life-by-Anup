import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Dashboard from './components/Dashboard';
import CoursePage from './components/CoursePage';
import Signup from './components/SignUp';
import Login from './components/Login';
import PrivateRoute from './PrivateRoute';
import Profile from './components/Profile';
import BulkTranslator from './components/BulkTranslator'; // Import BulkTranslator Page
import { LanguageProvider } from './contexts/LanguageContext';
import { auth } from './firebase';
import TopNavBar from './components/TopNavBar';
import Header from './components/Header'; // Import Header

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6F00',
    },
    secondary: {
      main: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div>Loading...</div>; // You can replace this with a spinner or loading screen
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LanguageProvider>
        <Router>
          {user && <TopNavBar />} {/* Render TopNavBar only if the user is logged in */}
          {user && <Header />} {/* Render Header only if the user is logged in */}
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<PrivateRoute element={Dashboard} />} />
            <Route path="/course/:language" element={<PrivateRoute element={CoursePage} />} />
            <Route path="/profile" element={<PrivateRoute element={Profile} />} />
            <Route path="/bulk-translator" element={<PrivateRoute element={BulkTranslator} />} /> {/* Bulk Translator Route */}
          </Routes>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
