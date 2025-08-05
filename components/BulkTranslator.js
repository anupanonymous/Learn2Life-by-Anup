import React, { useState } from 'react';
import { TextField, Button, Typography, Select, MenuItem } from '@mui/material';

const BulkTranslator = () => {
  const [text, setText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [language, setLanguage] = useState('en');

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'Hindi' },
    { code: 'ar', label: 'Arabic' },
    { code: 'es', label: 'Spanish' },
    { code: 'gu', label: 'Gujarati' },
  ];

  const handleTranslate = async () => {
    if (!text) return;

    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${language}`;
    
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      
      if (data.responseData.translatedText) {
        setTranslatedText(data.responseData.translatedText);
      } else {
        setTranslatedText('Translation failed. Please try again.');
      }
    } catch (error) {
      console.error('Error translating text:', error);
      setTranslatedText('Error occurred while translating. Please try again.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Bulk Translation
      </Typography>
      <TextField
        label="Text to Translate"
        variant="outlined"
        fullWidth
        multiline
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ marginBottom: '20px' }}
      />
      <Select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{ marginBottom: '20px', width: '100%' }}
      >
        {languages.map((lang) => (
          <MenuItem key={lang.code} value={lang.code}>
            {lang.label}
          </MenuItem>
        ))}
      </Select>
      <Button variant="contained" color="primary" onClick={handleTranslate}>
        Translate
      </Button>
      {translatedText && (
        <Typography variant="h6" style={{ marginTop: '20px' }}>
          {translatedText}
        </Typography>
      )}
    </div>
  );
};

export default BulkTranslator;
