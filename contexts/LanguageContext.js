import React, { createContext, useState } from 'react';

// Create the Language Context
export const LanguageContext = createContext();

// Create the Language Provider Component
export const LanguageProvider = ({ children }) => {
  const [rootLanguage, setRootLanguage] = useState('English'); // Default language is English

  const changeLanguage = (language) => {
    setRootLanguage(language);
  };

  return (
    <LanguageContext.Provider value={{ rootLanguage, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
