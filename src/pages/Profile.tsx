import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Typography,
  Button,
  Tabs,
  Tab,
  Chip,
  IconButton,
  Stack,
  LinearProgress,
} from '@mui/material';
import {
  Edit,
  LocationOn,
  School,
  Work,
  TrendingUp,
  EmojiEvents,
  Timeline,
  Assessment,
  Group,
  Event,
} from '@mui/icons-material';

// Mock user data
const mockUserData = {
  name: 'John Doe',
  avatar: 'https://i.pravatar.cc/300',
  banner: 'https://source.unsplash.com/random/1600x400/?campus',
  role: 'Student',
  major: 'Computer Science',
  year: 'Senior',
  location: 'Main Campus',
  bio: 'Passionate about AI and machine learning. Always eager to learn and collaborate on innovative projects.',
  stats: {
    posts: 156,
    followers: 423,
    following: 289,
  },
  badges: [
    { id: 1, name: 'Tech Enthusiast', icon: TrendingUp },
    { id: 2, name: 'Event Organizer', icon: Event },
    { id: 3, name: 'Top Contributor', icon: EmojiEvents },
  ],
  skills: ['Machine Learning', 'Web Development', 'Data Analysis', 'UI/UX Design'],
  activities: [
    {
      id: 1,
      type: 'post',
      content: 'Shared a new research paper on AI applications in social media',
      engagement: 45,
      timestamp: '2 hours ago',
    },
    {
      id: 2,
      type: 'event',
      content: 'Organized Tech Innovation Summit 2023',
      engagement: 89,
      timestamp: '1 day ago',
    },
    {
      id: 3,
      type: 'group',
      content: 'Joined AI & Machine Learning Club',
      engagement: 0,
      timestamp: '2 days ago',
    },
  ],
  insights: {
    activityLevel: 85,
    engagementRate: 72,
    topInterests: ['Technology', 'Research', 'Innovation'],
    recommendedConnections: 15,
  },
};

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};

const Profile = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box>
      {/* Profile Banner & Avatar */}
      <Box
        sx={{
          height: 200,
          position: 'relative',
          mb: 8,
          backgroundImage: `url(${mockUserData.banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 2,
        }}
      >
        <Avatar
          src={mockUserData.avatar}
          sx={{
            width: 120,
            height: 120,
            position: 'absolute',
            bottom: -60,
            left: 32,
            border: 4,
            borderColor: 'background.paper',
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {/* Profile Info */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h5">{mockUserData.name}</Typography>
                  <IconButton>
                    <Edit />
                  </IconButton>
                </Box>

                <Typography variant="body1" color="text.secondary" paragraph>
                  {mockUserData.bio}
                </Typography>

                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <School fontSize="small" color="action" />
                    <Typography variant="body2">
                      {mockUserData.major} • {mockUserData.year}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="body2">{mockUserData.location}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Work fontSize="small" color="action" />
                    <Typography variant="body2">{mockUserData.role}</Typography>
                  </Box>
                </Stack>

                <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 3 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6">{mockUserData.stats.posts}</Typography>
                    <Typography variant="body2" color="text.secondary">Posts</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6">{mockUserData.stats.followers}</Typography>
                    <Typography variant="body2" color="text.secondary">Followers</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6">{mockUserData.stats.following}</Typography>
                    <Typography variant="body2" color="text.secondary">Following</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Badges</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {mockUserData.badges.map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <Chip
                        key={badge.id}
                        icon={<Icon />}
                        label={badge.name}
                        variant="outlined"
                        sx={{ m: 0.5 }}
                      />
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Skills</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {mockUserData.skills.map((skill) => (
                    <Chip key={skill} label={skill} />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Activity Feed & Insights */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{ borderBottom: 1, borderColor: 'divider' }}
              >
                <Tab icon={<Timeline />} label="Activity" />
                <Tab icon={<Assessment />} label="Insights" />
                <Tab icon={<Group />} label="Connections" />
              </Tabs>

              <TabPanel value={tabValue} index={0}>
                <Stack spacing={2}>
                  {mockUserData.activities.map((activity) => (
                    <Card key={activity.id} variant="outlined">
                      <CardContent>
                        <Typography variant="body1">
                          {activity.content}
                        </Typography>
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mt: 1,
                          }}
                        >
                          <Typography variant="caption" color="text.secondary">
                            {activity.timestamp}
                          </Typography>
                          {activity.engagement > 0 && (
                            <Chip
                              size="small"
                              label={`${activity.engagement} engagements`}
                            />
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                <Stack spacing={3}>
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Activity Level
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <LinearProgress
                        variant="determinate"
                        value={mockUserData.insights.activityLevel}
                        sx={{ flexGrow: 1 }}
                      />
                      <Typography variant="body2">
                        {mockUserData.insights.activityLevel}%
                      </Typography>
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Engagement Rate
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <LinearProgress
                        variant="determinate"
                        value={mockUserData.insights.engagementRate}
                        sx={{ flexGrow: 1 }}
                      />
                      <Typography variant="body2">
                        {mockUserData.insights.engagementRate}%
                      </Typography>
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Top Interests
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {mockUserData.insights.topInterests.map((interest) => (
                        <Chip key={interest} label={interest} />
                      ))}
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Network Growth
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {mockUserData.insights.recommendedConnections} recommended connections
                      based on your interests and activities
                    </Typography>
                  </Box>
                </Stack>
              </TabPanel>

              <TabPanel value={tabValue} index={2}>
                {/* Connections tab content would go here */}
                <Typography variant="body1" color="text.secondary">
                  Connect with fellow students and professionals in your field
                </Typography>
              </TabPanel>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;