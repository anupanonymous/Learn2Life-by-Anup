import React, { useState, useEffect } from 'react';
import { Container, TextField, Button, Typography, Avatar, Box, Paper } from '@mui/material';
import { auth, db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { sendPasswordResetEmail } from 'firebase/auth'; // Import the function for sending password reset emails
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
  });
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const user = auth.currentUser;

  useEffect(() => {
    if (user) {
      const fetchUserData = async () => {
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            console.log('No such document!');
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      };

      fetchUserData();
    } else {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value,
    });
  };

  const handleSaveChanges = async () => {
    try {
      const docRef = doc(db, 'users', user.uid);
      await updateDoc(docRef, userData);
      setEditMode(false);
    } catch (error) {
      setError('Failed to update profile. Please try again.');
      console.error('Error updating profile:', error);
    }
  };

  const handlePasswordReset = async () => {
    try {
      await sendPasswordResetEmail(auth, user.email); // Correctly pass the auth object and user email
      alert('Password reset email sent!');
    } catch (error) {
      setError('Failed to send password reset email. Please try again.');
      console.error('Error sending password reset email:', error);
    }
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: '50px' }}>
      <Paper elevation={3} style={{ padding: '30px', borderRadius: '10px' }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Avatar sx={{ width: 80, height: 80, marginBottom: '20px' }} />
          <Typography variant="h5" component="h1" gutterBottom>
            {editMode ? 'Edit Profile' : 'Your Profile'}
          </Typography>

          {error && <Typography color="error">{error}</Typography>}

          <TextField
            variant="outlined"
            margin="normal"
            fullWidth
            label="Full Name"
            name="fullName"
            value={userData.fullName}
            onChange={handleInputChange}
            disabled={!editMode}
          />
          <TextField
            variant="outlined"
            margin="normal"
            fullWidth
            label="Email"
            name="email"
            value={userData.email}
            disabled={!editMode}
          />

          {editMode ? (
            <>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                style={{ marginTop: '20px' }}
                onClick={handleSaveChanges}
              >
                Save Changes
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                fullWidth
                style={{ marginTop: '10px' }}
                onClick={() => setEditMode(false)}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outlined"
                color="primary"
                fullWidth
                style={{ marginTop: '20px' }}
                onClick={() => setEditMode(true)}
              >
                Edit Profile
              </Button>
              <Button
                variant="contained"
                color="secondary"
                fullWidth
                style={{ marginTop: '10px' }}
                onClick={handlePasswordReset}
              >
                Reset Password
              </Button>
            </>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default ProfilePage;
