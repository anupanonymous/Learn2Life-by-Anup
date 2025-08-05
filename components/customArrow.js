import React from 'react';
import { IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const PrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <IconButton
      className={className}
      style={{ ...style, display: 'block' }}
      onClick={onClick}
    >
      <ArrowBackIcon />
    </IconButton>
  );
};

const NextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <IconButton
      className={className}
      style={{ ...style, display: 'block' }}
      onClick={onClick}
    >
      <ArrowForwardIcon />
    </IconButton>
  );
};

export { PrevArrow, NextArrow };
