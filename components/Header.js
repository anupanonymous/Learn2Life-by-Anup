import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Menu, MenuItem } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { auth } from '../firebase';
import TranslateIcon from '@mui/icons-material/Translate';

const Header = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  return (
    <AppBar position="static" style={{ marginBottom: '20px' }}>
      <Toolbar>
        <Typography variant="h6" style={{ flexGrow: 1 }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
        </Typography>
        <Button color="inherit" onClick={() => navigate('/course/English')}>Course</Button>
        <IconButton
          color="inherit"
          aria-controls="course-menu"
          aria-haspopup="true"
          onClick={handleMenuClick}
        >
          <MenuIcon />
        </IconButton>
        <Menu
          id="course-menu"
          anchorEl={anchorEl}
          keepMounted
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={() => navigate('/course/English')}>English</MenuItem>
          <MenuItem onClick={() => navigate('/course/Hindi')}>Hindi</MenuItem>
          <MenuItem onClick={() => navigate('/course/Arabic')}>Arabic</MenuItem>
          <MenuItem onClick={() => navigate('/course/Spanish')}>Spanish</MenuItem>
          <MenuItem onClick={() => navigate('/course/Gujarati')}>Gujarati</MenuItem>
        </Menu>
        <Button color="inherit" onClick={() => navigate('/bulk-translator')}>Bulk Translator</Button>
        <Button color="inherit" onClick={() => navigate('/profile')}>Profile</Button>
        <IconButton color="inherit" onClick={handleLogout}>
          <AccountCircleIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
