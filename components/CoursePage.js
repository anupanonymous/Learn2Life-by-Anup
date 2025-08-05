import React, { useState, useContext } from 'react';
import { Grid, Card, CardContent, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useParams, useNavigate } from 'react-router-dom';
import { englishLessons } from '../datas/English';
import { hindiLessons } from '../datas/Hindi';
import { arabicLessons } from '../datas/Arabic';
import { spanishLessons } from '../datas/Spanish';
import { gujaratiLessons } from '../datas/Gujarati';
import { LanguageContext } from '../contexts/LanguageContext';

// Map language names to their respective data
const courseDataMap = {
  English: englishLessons,
  Hindi: hindiLessons,
  Arabic: arabicLessons,
  Spanish: spanishLessons,
  Gujarati: gujaratiLessons,
};

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(4),
    backgroundColor: '#f7f8fa',
    minHeight: '100vh',
  },
  header: {
    marginBottom: theme.spacing(4),
    textAlign: 'center',
    color: '#333',
  },
  lessonCard: {
    padding: theme.spacing(2),
    borderRadius: 12,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    cursor: 'pointer',
    '&:hover': {
      transform: 'scale(1.05)',
      transition: 'transform 0.3s ease-in-out',
    },
  },
  backButton: {
    marginBottom: theme.spacing(2),
  },
}));

// Function to get phonetic transcription (for languages like Hindi, Arabic, Gujarati)
const getPhonetic = (text, language) => {
  // This is a placeholder. You would typically integrate with a phonetic transcription service or library.
  // For now, we are just returning the text with a note for demonstration purposes.
  return `Phonetic: [${text} in ${language}]`;
};

const translateAndEnhance = async (text, sourceLanguage, targetLanguage) => {
  try {
    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLanguage}|${targetLanguage}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    const translation = data.responseData.translatedText;

    // For demonstration, we'll add phonetic and usage examples for specific languages
    let enhancement = '';

    if (targetLanguage === 'en' && sourceLanguage !== 'en') {
      enhancement = getPhonetic(text, sourceLanguage);
    } else {
      enhancement = `This phrase is commonly used in ${sourceLanguage} to greet someone in the morning or evening. In ${targetLanguage}, it would be equivalent to saying "${translation}".`;
    }

    // Specific enhancements for each root language
    switch (targetLanguage) {
      case 'hi': // Hindi
        enhancement = `\n\n"${text}" का उच्चारण "${getPhonetic(text, 'Hindi')}" है। यह शब्द हिंदी में अभिवादन के लिए उपयोग होता है, जिसका अंग्रेजी में अर्थ "${translation}" होता है।`;
        break;
      case 'ar': // Arabic
        enhancement = `\n\n"${text}" في اللغة العربية يعني "${translation}". يتم استخدام هذا المصطلح عادة للتحية في أوقات معينة من اليوم. النطق باللغة العربية: "${getPhonetic(text, 'Arabic')}".`;
        break;
      case 'es': // Spanish
        enhancement = `\n\nEn español, "${text}" se traduce como "${translation}". Este término se usa comúnmente para saludar en diferentes momentos del día. Pronunciación en español: "${getPhonetic(text, 'Spanish')}".`;
        break;
      case 'gu': // Gujarati
        enhancement = `\n\n"${text}" નો અર્થ છે "${translation}". ગુજરાતીમાં આ શબ્દનો ઉચ્ચારણ છે: "${getPhonetic(text, 'Gujarati')}".`;
        break;
      default: // English or other languages
        enhancement = `This phrase is commonly used in ${sourceLanguage} to greet someone. The pronunciation in ${sourceLanguage} is similar to: "${getPhonetic(text, sourceLanguage)}".`;
        break;
    }

    return { translation, enhancement };
  } catch (error) {
    console.error('Translation error:', error);
    return { translation: 'Translation failed', enhancement: '' };
  }
};

const CoursePage = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const { language } = useParams();
  const { rootLanguage } = useContext(LanguageContext);

  const [open, setOpen] = useState(false);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [translatedContent, setTranslatedContent] = useState([]);

  const courseData = courseDataMap[language];

  if (!courseData) {
    return (
      <div className={classes.root}>
        <Typography variant="h4" className={classes.header}>
          No course data available for {language}
        </Typography>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => navigate(-1)}
          className={classes.backButton}
        >
          Back
        </Button>
      </div>
    );
  }

  const handleStartLesson = async (lesson) => {
    setCurrentLesson(lesson);
    const phrases = lesson.content.split(','); // Split the content by commas
    const translatedPhrases = await Promise.all(phrases.map(async (phrase) => {
      const { translation, enhancement } = await translateAndEnhance(phrase.trim(), language.toLowerCase(), rootLanguage.toLowerCase());
      return { original: phrase.trim(), translation, enhancement };
    }));
    setTranslatedContent(translatedPhrases);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentLesson(null);
    setTranslatedContent([]);
  };

  return (
    <div className={classes.root}>
      <Button
        variant="outlined"
        color="primary"
        onClick={() => navigate(-1)}
        className={classes.backButton}
      >
        Back
      </Button>

      <Typography variant="h4" className={classes.header}>
        {language} Language Course
      </Typography>

      <Grid container spacing={3}>
        {courseData.map((lesson, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card className={classes.lessonCard}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {lesson.title}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  {lesson.content}
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary" 
                  onClick={() => handleStartLesson(lesson)}
                >
                  Start Lesson
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Popup Dialog for Expanded Lesson */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>{currentLesson?.title}</DialogTitle>
        <DialogContent>
          {translatedContent.map((item, index) => (
            <div key={index}>
              <Typography variant="body1" style={{ fontWeight: 'bold' }}>
                {item.original}
              </Typography>
              <Typography variant="body2" style={{ color: '#888' }}>
                Translation: {item.translation}
              </Typography>
              <Typography variant="body2" style={{ marginBottom: '10px', color: '#666' }}>
                {item.enhancement}
              </Typography>
            </div>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CoursePage;
