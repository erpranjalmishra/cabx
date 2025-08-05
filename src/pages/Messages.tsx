import { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  TextField,
  IconButton,
  InputAdornment,
  Badge,
  Divider,
  Card,
  CardContent,
} from '@mui/material';
import {
  Search,
  Send,
  AttachFile,
  EmojiEmotions,
  MoreVert,
  Circle,
} from '@mui/icons-material';

// Mock data for conversations
const mockConversations = [
  {
    id: 1,
    name: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/150?img=1',
    lastMessage: 'Hey, are you coming to the AI workshop tomorrow?',
    timestamp: '10:30 AM',
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: 'Study Group',
    avatar: 'https://i.pravatar.cc/150?img=2',
    lastMessage: 'Mike: I've shared the notes from today's meeting',
    timestamp: 'Yesterday',
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?img=3',
    lastMessage: 'Thanks for your help with the project!',
    timestamp: 'Yesterday',
    unread: 0,
    online: true,
  },
];

// Mock data for messages
const mockMessages = [
  {
    id: 1,
    sender: 'Sarah Chen',
    content: 'Hey, are you coming to the AI workshop tomorrow?',
    timestamp: '10:30 AM',
    isSentByMe: false,
  },
  {
    id: 2,
    sender: 'Me',
    content: 'Yes, I'm planning to attend! Are you presenting?',
    timestamp: '10:32 AM',
    isSentByMe: true,
  },
  {
    id: 3,
    sender: 'Sarah Chen',
    content: 'Yeah! I'm doing a presentation on neural networks. It would be great to have you there!',
    timestamp: '10:33 AM',
    isSentByMe: false,
  },
];

const Messages = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [messages, setMessages] = useState(mockMessages);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    // Implement AI-powered smart search here
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    // In a real implementation, this would include:
    // 1. AI-powered content moderation
    // 2. Sentiment analysis
    // 3. Smart reply suggestions
    const message = {
      id: messages.length + 1,
      sender: 'Me',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSentByMe: true,
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  return (
    <Grid container spacing={2} sx={{ height: 'calc(100vh - 100px)' }}>
      {/* Conversations List */}
      <Grid item xs={12} md={4}>
        <Paper sx={{ height: '100%', overflow: 'hidden' }}>
          <Box sx={{ p: 2 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={handleSearch}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          
          <Divider />
          
          <List sx={{ overflow: 'auto', height: 'calc(100% - 70px)' }}>
            {mockConversations.map((conversation) => (
              <ListItem
                key={conversation.id}
                button
                selected={selectedConversation.id === conversation.id}
                onClick={() => setSelectedConversation(conversation)}
              >
                <ListItemAvatar>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    variant="dot"
                    sx={{
                      '& .MuiBadge-badge': {
                        backgroundColor: conversation.online ? '#44b700' : 'grey.500',
                      },
                    }}
                  >
                    <Avatar src={conversation.avatar} />
                  </Badge>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle2">{conversation.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {conversation.timestamp}
                      </Typography>
                    </Box>
                  }
                  secondary={
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      noWrap
                      sx={{ pr: 2 }}
                    >
                      {conversation.lastMessage}
                    </Typography>
                  }
                />
                {conversation.unread > 0 && (
                  <Badge
                    badgeContent={conversation.unread}
                    color="primary"
                    sx={{ ml: 1 }}
                  />
                )}
              </ListItem>
            ))}
          </List>
        </Paper>
      </Grid>

      {/* Chat Area */}
      <Grid item xs={12} md={8}>
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Chat Header */}
          <Box
            sx={{
              p: 2,
              display: 'flex',
              alignItems: 'center',
              borderBottom: 1,
              borderColor: 'divider',
            }}
          >
            <Avatar src={selectedConversation.avatar} sx={{ mr: 2 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle1">{selectedConversation.name}</Typography>
              {selectedConversation.online && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Circle sx={{ fontSize: 10, color: '#44b700' }} />
                  <Typography variant="caption" color="text.secondary">
                    Online
                  </Typography>
                </Box>
              )}
            </Box>
            <IconButton>
              <MoreVert />
            </IconButton>
          </Box>

          {/* Messages */}
          <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
            {messages.map((message) => (
              <Box
                key={message.id}
                sx={{
                  display: 'flex',
                  justifyContent: message.isSentByMe ? 'flex-end' : 'flex-start',
                  mb: 2,
                }}
              >
                <Card
                  sx={{
                    maxWidth: '70%',
                    bgcolor: message.isSentByMe ? 'primary.main' : 'background.paper',
                  }}
                >
                  <CardContent sx={{ py: 1, '&:last-child': { pb: 1 } }}>
                    <Typography
                      variant="body1"
                      color={message.isSentByMe ? 'primary.contrastText' : 'text.primary'}
                    >
                      {message.content}
                    </Typography>
                    <Typography
                      variant="caption"
                      color={message.isSentByMe ? 'primary.contrastText' : 'text.secondary'}
                      sx={{ opacity: 0.8 }}
                    >
                      {message.timestamp}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>

          {/* Message Input */}
          <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
            <TextField
              fullWidth
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton>
                      <EmojiEmotions />
                    </IconButton>
                    <IconButton>
                      <AttachFile />
                    </IconButton>
                    <IconButton onClick={handleSendMessage} color="primary">
                      <Send />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default Messages;