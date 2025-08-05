import React from 'react';
import { Card, CardContent, Typography, LinearProgress, Grid, Badge, Avatar } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme) => ({
  card: {
    padding: theme.spacing(2),
    borderRadius: 16,
    backgroundColor: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
  },
  progress: {
    height: '10px',
    borderRadius: 5,
  },
  badgeContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: theme.spacing(2),
  },
  badge: {
    padding: theme.spacing(2),
    textAlign: 'center',
  },
}));

const ProgressAchievements = () => {
  const classes = useStyles();

  return (
    <div>
      <Card className={classes.card}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Progress
          </Typography>
          <LinearProgress variant="determinate" value={75} className={classes.progress} color="primary" />
          <Typography variant="body2" color="textSecondary" gutterBottom>
            75% Complete
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={3} className={classes.badgeContainer}>
        <Grid item xs={6}>
          <Badge badgeContent={5} color="primary" className={classes.badge}>
            <Avatar>
              <EmojiEventsIcon />
            </Avatar>
            <Typography variant="caption">5 Achievements</Typography>
          </Badge>
        </Grid>
        <Grid item xs={6}>
          <Badge badgeContent={3} color="secondary" className={classes.badge}>
            <Avatar>
              <EmojiEventsIcon />
            </Avatar>
            <Typography variant="caption">3 Achievements</Typography>
          </Badge>
        </Grid>
      </Grid>
    </div>
  );
};

export default ProgressAchievements;
