import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser, clearError } from '../redux/userSlice';
// ייבוא רכיבי העיצוב של Material UI
import { 
  Box, Button, TextField, Typography, Paper, Container, 
  Avatar, Alert, Link, CircularProgress 
} from '@mui/material';
// ייבוא אייקונים מתאימים למסך כניסה והרשמה
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const Auth = () => {
  // --- ניהול State מקומי ---
  
  // isLogin קובע האם המשתמש רואה כרגע מסך "כניסה" (true) או "הרשמה" (false)
  const [isLogin, setIsLogin] = useState(true);
  // שדות הקלט עבור שם המשתמש ומספר הטלפון
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  const dispatch = useDispatch();
  
  // משיכת נתונים מה-Redux: מצב טעינה, שגיאות, והאם המשתמש לא נמצא במערכת
  const { loading, error, userNotFound } = useSelector((state) => state.user);

  /**
   * פונקציה למעבר בין מצב כניסה למצב הרשמה.
   * היא משנה את ה-State ומנקה שגיאות קודמות כדי שהמשתמש יתחיל דף נקי.
   */
  const toggleAuthMode = () => {
    setIsLogin((prev) => !prev);
    dispatch(clearError()); 
  };

  /**
   * פונקציה המופעלת בעת לחיצה על כפתור השליחה (Submit).
   * בודקת האם אנחנו במצב כניסה או הרשמה ושולחת את הפקודה המתאימה לשרת.
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // מניעת רענון של הדף בעת שליחת הטופס
    if (isLogin) {
      // אם אנחנו בכניסה - שולחים רק טלפון
      dispatch(loginUser({ phone }));
    } else {
      // אם אנחנו בהרשמה - שולחים שם וטלפון
      dispatch(registerUser({ name, phone }));
    }
  };

  return (
    <Container maxWidth="xs">
      {/* Box מרכזי שממרכז את כל התוכן במסך */}
      <Box sx={{ mt: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* כרטיס (Paper) בעיצוב "סטודיו" כהה עם מסגרת עדינה וצל עמוק */}
        <Paper elevation={0} sx={{ 
          p: 4, 
          width: '100%', 
          textAlign: 'center', 
          bgcolor: 'background.paper', 
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          borderRadius: 4
        }}>
          
          {/* אייקון משתנה: מנעול בכניסה, פלוס בהרשמה */}
          <Avatar sx={{ m: '0 auto 10px', bgcolor: isLogin ? 'primary.main' : 'secondary.main' }}>
            {isLogin ? <LockOutlinedIcon /> : <PersonAddIcon />}
          </Avatar>

          {/* כותרת משתנה לפי המצב */}
          <Typography variant="h4" sx={{ fontWeight: '900', mb: 3, letterSpacing: '-1px' }}>
            {isLogin ? 'כניסה' : 'הרשמה'}
          </Typography>

          {/* הודעת אזהרה חכמה: מופיעה אם המשתמש ניסה להיכנס והטלפון לא קיים */}
          {userNotFound && (
            <Alert 
              severity="warning" 
              sx={{ 
                mb: 3, 
                textAlign: 'right',
                bgcolor: 'rgba(255, 167, 38, 0.05)', 
                color: '#ffb74d', 
                border: '1px solid rgba(255, 167, 38, 0.2)',
                '& .MuiAlert-icon': { color: '#ffb74d' }
              }}
            >
              לא מצאנו אותך... אולי כדאי {' '}
              {/* קישור בתוך ההודעה שמעביר את המשתמש ישירות למסך הרשמה */}
              <Typography 
                component="span" 
                onClick={toggleAuthMode} 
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

          {/* הצגת שגיאות כלליות מהשרת (למשל בעיות תקשורת) */}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          {/* הטופס עצמו */}
          <Box component="form" onSubmit={handleSubmit}>
            
            {/* שדה "שם מלא" - מוצג רק אם המשתמש במצב "הרשמה" */}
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

            {/* שדה מספר טלפון - תמיד מופיע */}
            <TextField
              margin="normal"
              fullWidth
              label="מספר טלפון"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            
            {/* כפתור אישור - משנה את הטקסט שלו ומציג טעינה במידת הצורך */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 4, mb: 2, height: 55, fontWeight: '900', fontSize: '1rem' }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : (isLogin ? 'התחברות' : 'צור חשבון')}
            </Button>

            {/* קישור בתחתית המעביר בין כניסה להרשמה ולהפך */}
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