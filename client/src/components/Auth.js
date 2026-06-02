import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser, clearError } from '../redux/userSlice';
import { Box, Button, TextField, Typography, Paper, Container, Avatar, Alert, Link, CircularProgress } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  const dispatch = useDispatch();
  const { loading, error, userNotFound } = useSelector((state) => state.user);

  // פונקציה שעוברת בין מצבים ומנקה שגיאות
  const toggleAuthMode = () => {
    setIsLogin((prev) => !prev);
    dispatch(clearError()); // מנקה את הודעת השגיאה כשעוברים מסך
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      dispatch(loginUser({ phone }));
    } else {
      dispatch(registerUser({ name, phone }));
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={0} sx={{ 
          p: 4, 
          width: '100%', 
          textAlign: 'center', 
          bgcolor: 'background.paper', 
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
        }}>
          
          <Avatar sx={{ m: '0 auto 10px', bgcolor: isLogin ? 'primary.main' : 'secondary.main' }}>
            {isLogin ? <LockOutlinedIcon /> : <PersonAddIcon />}
          </Avatar>

          <Typography variant="h4" sx={{ fontWeight: '900', mb: 3, letterSpacing: '-1px' }}>
            {isLogin ? 'כניסה' : 'הרשמה'}
          </Typography>

          {/* הודעת אזהרה מעוצבת - כתום יוקרתי שמשתלב בשחור */}
          {userNotFound && (
            <Alert 
              severity="warning" 
              sx={{ 
                mb: 3, 
                textAlign: 'right',
                bgcolor: 'rgba(255, 167, 38, 0.05)', // כתום שקוף מאוד
                color: '#ffb74d', // כתום זהב עדין
                border: '1px solid rgba(255, 167, 38, 0.2)', // מסגרת עדינה
                '& .MuiAlert-icon': { color: '#ffb74d' }
              }}
            >
              לא מצאנו אותך... אולי כדאי {' '}
              <Typography 
                component="span" 
                onClick={toggleAuthMode} // הפונקציה שתעביר אותך להרשמה
                sx={{ 
                  cursor: 'pointer', 
                  fontWeight: 'bold', 
                  textDecoration: 'underline',
                  '&:hover': { color: 'white' }
                }}
              >
                להירשם?
              </Typography>
            </Alert>
          )}

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            {!isLogin && (
              <TextField
                margin="normal"
                fullWidth
                label="שם מלא"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                sx={{ mb: 1 }}
              />
            )}
            <TextField
              margin="normal"
              fullWidth
              label="מספר טלפון"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 4, mb: 2, height: 55, fontWeight: '900', fontSize: '1rem' }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : (isLogin ? 'התחברות' : 'צור חשבון')}
            </Button>

            <Link 
              onClick={toggleAuthMode}
              sx={{ 
                cursor: 'pointer', 
                color: 'text.secondary', 
                textDecoration: 'none',
                fontSize: '0.9rem',
                '&:hover': { color: 'secondary.main' }
              }}
            >
              {isLogin ? "אין לך חשבון? הירשם כאן" : "כבר יש לך חשבון? התחבר"}
            </Link>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Auth;