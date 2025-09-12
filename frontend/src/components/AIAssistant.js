import React, { useState, useRef, useEffect } from 'react';
import {
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  IconButton,
  CircularProgress
} from '@mui/material';
import {
  Chat as ChatIcon,
  Close as CloseIcon,
  Send as SendIcon
} from '@mui/icons-material';

function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    { type: 'assistant', content: "Hello! I'm your AI assistant. How can I help you with the ERP system today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  // Helper delay function
  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  const handleSendMessage = async () => {
    if (!query.trim()) return;

    const userMessage = { type: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);
    setIsStreaming(true);
    setStreamingMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/ai/chat/stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ query })
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullMessage = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);

            if (data === '[DONE]') {
              setIsStreaming(false);
              const assistantMessage = { type: 'assistant', content: fullMessage };
              setMessages(prev => [...prev, assistantMessage]);
              setStreamingMessage('');
              return;
            }

            try {
              const parsed = JSON.parse(data);
              if (parsed.chunk) {
                await delay(50);  // Add delay of 50ms between chunks to slow down typing
                fullMessage += parsed.chunk;
                setStreamingMessage(fullMessage);
              } else if (parsed.error) {
                throw new Error(parsed.error);
              }
            } catch (e) {
              // Ignore parsing errors for incomplete JSON
            }
          }
        }
      }
    } catch (error) {
      console.error('Streaming error:', error);
      setIsStreaming(false);
      const errorMessage = { 
        type: 'assistant', 
        content: "Sorry, I'm having trouble connecting right now. Please try again later." 
      };
      setMessages(prev => [...prev, errorMessage]);
      setStreamingMessage('');
    } finally {
      setLoading(false);
      setQuery('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      <Fab
        color="primary"
        aria-label="chat"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          zIndex: 1000
        }}
        onClick={() => setOpen(true)}
      >
        <ChatIcon />
      </Fab>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { height: '80vh' } }}
      >
        <DialogTitle>
          AI Assistant
          <IconButton
            aria-label="close"
            onClick={() => setOpen(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 1, padding: 2 }}>
          <Box sx={{ flexGrow: 1, overflowY: 'auto', marginBottom: 2 }}>
            {messages.map((message, index) => (
              <Paper
                key={index}
                sx={{
                  padding: 1.5,
                  marginBottom: 1,
                  backgroundColor: message.type === 'user' ? '#e3f2fd' : '#f5f5f5',
                  alignSelf: message.type === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  marginLeft: message.type === 'user' ? 'auto' : 0,
                  marginRight: message.type === 'assistant' ? 'auto' : 0
                }}
              >
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontWeight: message.type === 'user' ? 'bold' : 'normal',
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {message.content}
                </Typography>
              </Paper>
            ))}

            {isStreaming && streamingMessage && (
              <Paper
                sx={{
                  padding: 1.5,
                  marginBottom: 1,
                  backgroundColor: '#f5f5f5',
                  alignSelf: 'flex-start',
                  maxWidth: '80%',
                  position: 'relative'
                }}
              >
                <Typography 
                  variant="body2"
                  sx={{ whiteSpace: 'pre-wrap' }}
                >
                  {streamingMessage}
                  <span 
                    style={{ 
                      animation: 'blink 1s infinite',
                      marginLeft: '2px',
                      fontWeight: 'bold'
                    }}
                  >
                    |
                  </span>
                </Typography>
              </Paper>
            )}

            {loading && !isStreaming && (
              <Box sx={{ display: 'flex', justifyContent: 'center', padding: 2 }}>
                <CircularProgress size={24} />
              </Box>
            )}
            <div ref={messagesEndRef} />
          </Box>
        </DialogContent>

        <DialogActions sx={{ padding: 2, gap: 1 }}>
          <TextField
            fullWidth
            multiline
            maxRows={3}
            placeholder="Type your message..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
          <Button
            variant="contained"
            onClick={handleSendMessage}
            disabled={loading || !query.trim()}
            sx={{ minWidth: 'auto', padding: 1 }}
          >
            <SendIcon />
          </Button>
        </DialogActions>
      </Dialog>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </>
  );
}

export default AIAssistant;
