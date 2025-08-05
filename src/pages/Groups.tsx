import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Avatar,
  AvatarGroup,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
} from '@mui/material';
import {
  Search,
  Add,
  People,
  Notifications,
  TrendingUp,
  School,
  Code,
  SportsEsports,
  Brush,
} from '@mui/icons-material';

// Mock data for AI-suggested groups
const mockGroups = [
  {
    id: 1,
    name: 'AI & Machine Learning Club',
    description: 'Explore the latest in AI and ML with fellow enthusiasts',
    members: 156,
    category: 'Technology',
    icon: Code,
    image: 'https://source.unsplash.com/random/400x200/?artificial-intelligence',
    tags: ['AI', 'Machine Learning', 'Tech'],
    activity: 'high',
  },
  {
    id: 2,
    name: 'Campus Art Collective',
    description: 'A community for artists and art lovers to share and collaborate',
    members: 89,
    category: 'Arts',
    icon: Brush,
    image: 'https://source.unsplash.com/random/400x200/?art',
    tags: ['Art', 'Creative', 'Design'],
    activity: 'medium',
  },
  {
    id: 3,
    name: 'E-Sports Team',
    description: 'Competitive gaming and tournament organization',
    members: 234,
    category: 'Gaming',
    icon: SportsEsports,
    image: 'https://source.unsplash.com/random/400x200/?gaming',
    tags: ['Gaming', 'E-Sports', 'Competition'],
    activity: 'high',
  },
];

const Groups = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [groups, setGroups] = useState(mockGroups);

  // AI-powered group recommendations would be implemented here
  const getRecommendedGroups = () => {
    // This would use TensorFlow.js to analyze user interests and suggest relevant groups
    return groups;
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    // Implement AI-powered smart search here
  };

  return (
    <Box>
      {/* Search and Filters */}
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search groups..."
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
            icon={<TrendingUp />}
            label="Trending"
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
            icon={<Code />}
            label="Tech"
            onClick={() => {}}
            variant="outlined"
          />
          <Chip
            icon={<Brush />}
            label="Arts"
            onClick={() => {}}
            variant="outlined"
          />
        </Box>
      </Box>

      {/* Groups Grid */}
      <Grid container spacing={3}>
        {/* Create Group Card */}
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
              Create New Group
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center">
              Start a community around your interests
            </Typography>
          </Card>
        </Grid>

        {/* Group Cards */}
        {groups.map((group) => {
          const Icon = group.icon;
          return (
            <Grid item xs={12} sm={6} md={4} key={group.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={group.image}
                  alt={group.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        mr: 2,
                      }}
                    >
                      <Icon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {group.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {group.members} members
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="body2" paragraph>
                    {group.description}
                  </Typography>

                  <Box sx={{ mb: 2 }}>
                    {group.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{ mr: 1, mb: 1 }}
                      />
                    ))}
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <AvatarGroup max={3} sx={{ mr: 2 }}>
                      <Avatar src="https://i.pravatar.cc/150?img=1" />
                      <Avatar src="https://i.pravatar.cc/150?img=2" />
                      <Avatar src="https://i.pravatar.cc/150?img=3" />
                      <Avatar src="https://i.pravatar.cc/150?img=4" />
                    </AvatarGroup>
                    <Typography variant="body2" color="text.secondary">
                      {group.activity === 'high' ? 'Very Active' : 'Active'}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="contained"
                      startIcon={<People />}
                      fullWidth
                    >
                      Join
                    </Button>
                    <IconButton>
                      <Notifications />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default Groups;