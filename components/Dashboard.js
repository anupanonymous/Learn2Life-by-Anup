import React, { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, Avatar, List, ListItem, LinearProgress, Button, IconButton, Badge } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useNavigate } from 'react-router-dom';
import LanguageIcon from '@mui/icons-material/Language';
import StarIcon from '@mui/icons-material/Star';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import Translator from './Translator';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(4),
    backgroundColor: '#f0f2f5',
    minHeight: '100vh',
  },
  header: {
    marginBottom: theme.spacing(4),
    textAlign: 'center',
    color: '#333',
  },
  carouselCard: {
    padding: theme.spacing(4),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    height: '100%',
    position: 'relative',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: '#fff',
    overflow: 'hidden',
  },
  carouselImage: {
    height: '300px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    cursor: 'pointer',
  },
  slickArrow: {
    zIndex: 2,
    color: '#fff',
    '&:hover': {
      color: '#ff6f00',
    },
  },
  courseButton: {
    backgroundColor: '#ff6f00',
    color: '#fff',
    padding: '10px 20px',
    borderRadius: '5px',
    '&:hover': {
      backgroundColor: '#e65c00',
    },
  },
  translatorCard: {
    padding: theme.spacing(4),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  progressCard: {
    padding: theme.spacing(2),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  goalCard: {
    padding: theme.spacing(2),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  leaderboardCard: {
    padding: theme.spacing(2),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  achievementCard: {
    padding: theme.spacing(2),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  recentCard: {
    padding: theme.spacing(2),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
}));

const Dashboard = () => {
  const classes = useStyles();
  const navigate = useNavigate();

  const [progress, setProgress] = useState(0); // Initialize progress state
  const [recentActivities, setRecentActivities] = useState([]); // Initialize recent activities state

  const languages = [
    { name: 'English', image: require('../images/English.jpg') },
    { name: 'Hindi', image: require('../images/Hindi.jpg') },
    { name: 'Arabic', image: require('../images/Arabic.jpg') },
    { name: 'Spanish', image: require('../images/Spanish.jpg') },
    { name: 'Gujarati', image: require('../images/Gujrati.jpg') },
  ];

  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    nextArrow: <div className={classes.slickArrow}>→</div>,
    prevArrow: <div className={classes.slickArrow}>←</div>,
  };

  const handleStartLesson = (language) => {
    // Update progress
    setProgress((prev) => Math.min(prev + 10, 100)); // Increment by 10% for each lesson

    // Log the activity
    const newActivity = `Started a lesson in ${language}`;
    setRecentActivities((prev) => [...prev, newActivity]);

    // Navigate to the course page
    navigate(`/course/${language}`);
  };

  return (
    <div className={classes.root}>
      <Typography variant="h4" className={classes.header}>
        Your Language Learning Dashboard
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        <Grid item xs={12} md={6}>
          <Card className={classes.carouselCard}>
            <Slider {...carouselSettings}>
              {languages.map((language) => (
                <div key={language.name}>
                  <div
                    className={classes.carouselImage}
                    style={{
                      backgroundImage: `url(${language.image})`,
                    }}
                    onClick={() => handleStartLesson(language.name)} 
                  >
                    <Typography variant="h4" className={classes.courseButton}>
                      Start {language.name} Course
                    </Typography>
                  </div>
                </div>
              ))}
            </Slider>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className={classes.translatorCard}>
            <CardContent>
              <Typography variant="h5" color="primary" gutterBottom>
                Translate Text
              </Typography>
              <Translator /> {/* Embed the Translator component here */}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3} style={{ marginTop: '24px' }}>
        <Grid item xs={12} md={6}>
          <Card className={classes.progressCard}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Progress Tracker
              </Typography>
              <Typography variant="body2" gutterBottom>
                Progress: {progress}%
              </Typography>
              <LinearProgress variant="determinate" value={progress} color="primary" />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className={classes.goalCard}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Daily Goals
              </Typography>
              <Typography variant="body2">Complete 3 Lessons</Typography>
              <Button variant="contained" color="primary" style={{ marginTop: '10px' }}>
                Start Lesson
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className={classes.leaderboardCard}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Leaderboard
              </Typography>
              <List>
                <ListItem>
                  <IconButton className={classes.iconButton}>
                    <StarIcon />
                  </IconButton>
                  User A - 1500 XP
                </ListItem>
                <ListItem>
                  <IconButton className={classes.iconButton}>
                    <StarIcon />
                  </IconButton>
                  User B - 1300 XP
                </ListItem>
                <ListItem>
                  <IconButton className={classes.iconButton}>
                    <StarIcon />
                  </IconButton>
                  You - 1200 XP
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className={classes.achievementCard}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Achievements
              </Typography>
              <Grid container spacing={2}>
                <Grid item>
                  <Badge badgeContent={5} color="primary">
                    <Avatar>
                      <EmojiEventsIcon />
                    </Avatar>
                  </Badge>
                </Grid>
                <Grid item>
                  <Badge badgeContent={3} color="secondary">
                    <Avatar>
                      <EmojiEventsIcon />
                    </Avatar>
                  </Badge>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card className={classes.recentCard}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activities
              </Typography>
              <List>
                {recentActivities.map((activity, index) => (
                  <ListItem key={index}>
                    <IconButton className={classes.iconButton}>
                      <LanguageIcon />
                    </IconButton>
                    {activity}
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;
