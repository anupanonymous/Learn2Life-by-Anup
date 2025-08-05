import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Select, MenuItem } from '@mui/material';
import { LanguageContext } from '../contexts/LanguageContext';

const TopNavBar = () => {
  const { rootLanguage, changeLanguage } = useContext(LanguageContext);

  const handleLanguageChange = (event) => {
    const selectedLanguage = event.target.value;
    changeLanguage(selectedLanguage);
    translatePage(selectedLanguage);
  };

  const translatePage = (language) => {
    const languageCodeMap = {
      English: 'en',
      Hindi: 'hi',
      Arabic: 'ar',
      Spanish: 'es',
      Gujarati: 'gu',
    };

    const googleTranslateElement = document.querySelector('#google_translate_element select');
    if (googleTranslateElement) {
      googleTranslateElement.value = languageCodeMap[language];
      googleTranslateElement.dispatchEvent(new Event('change'));
    }
  };

  return (
    <AppBar position="static" style={{ height: '50px' }}> {/* Reduced height */}
      <Toolbar style={{ minHeight: '50px' }}> {/* Adjusted minHeight */}
        <Typography variant="h6" style={{ flexGrow: 1 }}>
          Root Language:
        </Typography>
        <Select
          value={rootLanguage}
          onChange={handleLanguageChange}
          style={{ color: 'white' }}
        >
          <MenuItem value="English">English</MenuItem>
          <MenuItem value="Hindi">Hindi</MenuItem>
          <MenuItem value="Arabic">Arabic</MenuItem>
          <MenuItem value="Spanish">Spanish</MenuItem>
          <MenuItem value="Gujarati">Gujarati</MenuItem>
        </Select>
      </Toolbar>
    </AppBar>
  );
};

export default TopNavBar;
