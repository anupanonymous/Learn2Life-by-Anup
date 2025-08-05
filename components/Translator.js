import React, { useState } from 'react';
import { TextField, Button, Typography, Select, MenuItem } from '@mui/material';

const Translator = () => {
  const [text, setText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('hi');
  const [isLoading, setIsLoading] = useState(false);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'Hindi' },
    { code: 'ar', label: 'Arabic' },
    { code: 'es', label: 'Spanish' },
    { code: 'gu', label: 'Gujarati' },
  ];

  const handleTranslate = async () => {
    if (!text) return;
    setIsLoading(true);
    const apiUrl = `https://api.mymemory.translated.net/get?q=${text}&langpair=${sourceLang}|${targetLang}`;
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
      setTranslatedText('Translation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
      <Typography variant="h6" gutterBottom>
        Real-Time Translator
      </Typography>
      <TextField
        label="Text to Translate"
        variant="outlined"
        fullWidth
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ marginBottom: '20px' }}
      />
      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <Select
          value={sourceLang}
          onChange={(e) => setSourceLang(e.target.value)}
          style={{ marginRight: '10px', flex: 1 }}
        >
          {languages.map((lang) => (
            <MenuItem key={lang.code} value={lang.code}>
              {lang.label}
            </MenuItem>
          ))}
        </Select>
        <Select
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
          style={{ flex: 1 }}
        >
          {languages.map((lang) => (
            <MenuItem key={lang.code} value={lang.code}>
              {lang.label}
            </MenuItem>
          ))}
        </Select>
      </div>
      <Button
        variant="contained"
        color="primary"
        onClick={handleTranslate}
        fullWidth
        disabled={isLoading}
      >
        {isLoading ? 'Translating...' : 'Translate'}
      </Button>
      {translatedText && (
        <Typography variant="h6" style={{ marginTop: '20px', textAlign: 'center' }}>
          {translatedText}
        </Typography>
      )}
    </div>
  );
};

export default Translator;
