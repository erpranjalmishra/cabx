import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Avatar,
  Stack,
} from '@mui/material';
import {
  Search,
  Add,
  Event as EventIcon,
  LocationOn,
  AccessTime,
  Bookmark,
  BookmarkBorder,
  Share,
  Category,
  EmojiEvents,
  School,
  Celebration,
} from '@mui/icons-material';

// Mock data for AI-suggested events
const mockEvents = [
  {
    id: 1,
    title: 'Tech Innovation Summit 2023',
    description: 'Join us for a day of cutting-edge technology discussions and networking',
    date: '2023-08-15T10:00:00',
    location: 'Main Campus Auditorium',
    category: 'Technology',
    image: 'https://source.unsplash.com/random/400x200/?technology',
    attendees: 89,
    maxCapacity: 150,
    tags: ['Tech', 'Innovation', 'Networking'],
    isBookmarked: false,
  },
  {
    id: 2,
    title: 'Campus Art Exhibition',
    description: 'Showcase of student artwork from various disciplines',
    date: '2023-08-20T14:00:00',
    location: 'Art Gallery',
    category: 'Arts',
    image: 'https://source.unsplash.com/random/400x200/?art-exhibition',
    attendees: 45,
    maxCapacity: 100,
    tags: ['Art', 'Exhibition', 'Culture'],
    isBookmarked: true,
  },
  {
    id: 3,
    title: 'Graduation Ceremony 2023',
    description: 'Annual graduation ceremony for the Class of 2023',
    date: '2023-09-01T09:00:00',
    location: 'University Stadium',
    category: 'Academic',
    image: 'https://source.unsplash.com/random/400x200/?graduation',
    attendees: 500,
    maxCapacity: 1000,
    tags: ['Graduation', 'Ceremony', 'Academic'],
    isBookmarked: false,
  },
];

const Events = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState(mockEvents);

  // AI-powered event recommendations would be implemented here
  const getRecommendedEvents = () => {
    // This would use TensorFlow.js to analyze user interests and suggest relevant events
    return events;
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    // Implement AI-powered smart search here
  };

  const toggleBookmark = (eventId: number) => {
    setEvents(events.map(event =>
      event.id === eventId
        ? { ...event, isBookmarked: !event.isBookmarked }
        : event
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Box>
      {/* Search and Filters */}
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search events..."
          value={searchQuery}
          onChange={handleSearch}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            icon={<EmojiEvents />}
            label="Featured"
            onClick={() => {}}
            color="primary"
          />
          <Chip
            icon={<School />}
            label="Academic"
            onClick={() => {}}
            variant="outlined"
          />
          <Chip
            icon={<Category />}
            label="Tech"
            onClick={() => {}}
            variant="outlined"
          />
          <Chip
            icon={<Celebration />}
            label="Social"
            onClick={() => {}}
            variant="outlined"
          />
        </Box>
      </Box>

      {/* Events Grid */}
      <Grid container spacing={3}>
        {/* Create Event Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              p: 3,
              bgcolor: 'background.default',
              border: '2px dashed',
              borderColor: 'divider',
            }}
          >
            <IconButton
              sx={{
                mb: 2,
                width: 60,
                height: 60,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '&:hover': { bgcolor: 'primary.dark' },
              }}
            >
              <Add sx={{ fontSize: 32 }} />
            </IconButton>
            <Typography variant="h6" gutterBottom>
              Create New Event
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center">
              Plan and organize your campus event
            </Typography>
          </Card>
        </Grid>

        {/* Event Cards */}
        {events.map((event) => (
          <Grid item xs={12} sm={6} md={4} key={event.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="140"
                image={event.image}
                alt={event.title}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Typography variant="h6" gutterBottom>
                    {event.title}
                  </Typography>
                  <IconButton
                    onClick={() => toggleBookmark(event.id)}
                    color="primary"
                  >
                    {event.isBookmarked ? <Bookmark /> : <BookmarkBorder />}
                  </IconButton>
                </Box>

                <Stack spacing={2}>
                  <Typography variant="body2" color="text.secondary">
                    {event.description}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTime fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(event.date)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {event.location}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <EventIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {event.attendees} attending • {event.maxCapacity - event.attendees} spots left
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    {event.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{ mr: 1, mb: 1 }}
                      />
                    ))}
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="contained"
                      startIcon={<EventIcon />}
                      fullWidth
                    >
                      RSVP
                    </Button>
                    <IconButton>
                      <Share />
                    </IconButton>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Events;