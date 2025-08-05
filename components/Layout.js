import React from 'react';
import TopNavBar from './TopNavBar';
// import Sidebar from './Sidebar'; 
import { Box } from '@mui/material';

const Layout = ({ children }) => {
  return (
    <Box>
      <TopNavBar />
      <Box display="flex">
        {/* <Sidebar /> */}
        <Box>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
