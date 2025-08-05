import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Typography,
  Divider,
  Button,
} from '@mui/material';
import {
  Home,
  Group,
  Event,
  Message,
  Person,
  Settings,
  Add,
} from '@mui/icons-material';

const navigation = [
  { name: 'Feed', icon: Home, path: '/' },
  { name: 'Groups', icon: Group, path: '/groups' },
  { name: 'Events', icon: Event, path: '/events' },
  { name: 'Messages', icon: Message, path: '/messages' },
  { name: 'Profile', icon: Person, path: '/profile' },
  { name: 'Settings', icon: Settings, path: '/settings' },
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box sx={{ py: 2 }}>
      {/* User Profile Section */}
      <Box sx={{ px: 2, mb: 3, textAlign: 'center' }}>
        <Avatar
          sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}
          src="https://i.pravatar.cc/300"
        />
        <Typography variant="h6" gutterBottom>
          John Doe
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Computer Science • Year 3
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          fullWidth
          sx={{ mt: 2 }}
        >
          Create Post
        </Button>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Navigation Links */}
      <List>
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <ListItem key={item.name} disablePadding>
              <ListItemButton
                selected={isActive}
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  mx: 1,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                    },
                    '& .MuiListItemIcon-root': {
                      color: 'inherit',
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive ? 'inherit' : 'text.primary',
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText primary={item.name} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* AI Assistant Prompt */}
      <Box sx={{ p: 2, mt: 2 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Need help? Ask our AI Assistant
        </Typography>
        <Button
          variant="outlined"
          fullWidth
          sx={{
            justifyContent: 'left',
            textAlign: 'left',
            color: 'text.secondary',
            borderColor: 'divider',
          }}
        >
          Ask anything...
        </Button>
      </Box>
    </Box>
  );
};

export default Sidebar;