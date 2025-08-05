import React, { useState } from 'react';
import { Button, TextField, Typography, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase'; // Ensure the correct path to firebase.js
import { signInWithEmailAndPassword } from 'firebase/auth'; // Import the signIn function from Firebase

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password); // Use signInWithEmailAndPassword with the auth object
      navigate('/');
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <Container maxWidth="xs">
      <Typography variant="h4" component="h1" align="center" gutterBottom>
        Log In
      </Typography>
      {error && <Typography color="error">{error}</Typography>}
      <TextField
        variant="outlined"
        margin="normal"
        fullWidth
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextField
        variant="outlined"
        margin="normal"
        fullWidth
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleLogin}
        style={{ marginTop: '20px' }}
      >
        Log In
      </Button>
      <Button
        variant="contained"
        color="secondary"
        fullWidth
        onClick={() => navigate('/signup')}
        style={{ marginTop: '10px' }}
      >
        Don't have an account? Sign Up
      </Button>
    </Container>
  );
};

export default Login;
