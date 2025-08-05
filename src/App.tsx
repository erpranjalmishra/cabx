import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Box, useTheme } from '@mui/material';
import { useThemeStore } from './main';

// Layout components
import MainLayout from './layouts/MainLayout';

// Pages
import Feed from './pages/Feed';
import Groups from './pages/Groups';
import Events from './pages/Events';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

const App = () => {
  const theme = useTheme();
  const location = useLocation();
  const mode = useThemeStore((state) => state.mode);

  // Update theme mode in localStorage
  useEffect(() => {
    localStorage.setItem('themeMode', mode);
  }, [mode]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Feed />} />
          <Route path="groups" element={<Groups />} />
          <Route path="events" element={<Events />} />
          <Route path="messages" element={<Messages />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Box>
  );
};

export default App;