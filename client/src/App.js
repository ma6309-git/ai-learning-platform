import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
// ייבוא רכיבי העיצוב המרכזיים של Material UI
import {
  ThemeProvider,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
  Stack,
} from "@mui/material";

// הגדרות RTL (Right-to-Left) - דרוש כדי שהעיצוב יתהפך ויתאים לעברית בצורה מושלמת
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

// ייבוא הקבצים והקומפוננטות שבנינו
import theme from "./theme";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";
import AdminPanel from "./components/AdminPanel";

// יצירת "מנוע" ה-RTL: הופך את כל ה-Padding, Margin ויישור הטקסט לצד ימין
const cacheRtl = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

function App() {
  /**
   * ניהול מצב הניווט: המשתנה view קובע איזה מסך יוצג למשתמש מחובר
   * 'dashboard' - מסך הלמידה הראשי
   * 'admin' - פאנל הניהול (למנהלים בלבד)
   */
  const [view, setView] = useState("dashboard");

  // משיכת פרטי המשתמש מה-Store הגלובלי (Redux)
  const { userInfo } = useSelector((state) => state.user);

  /**
   * פונקציה לגלילה חלקה להיסטוריית הלמידה.
   * אם המשתמש נמצא כרגע בתוך פאנל הניהול, הפונקציה קודם מחזירה אותו
   * למסך הדאשבורד ורק אז מבצעת את הגלילה.
   */
  const scrollToHistory = () => {
    if (view !== "dashboard") {
      setView("dashboard");
      // שימוש ב-setTimeout כדי לתת ל-React זמן להחליף את המסך לפני הגלילה
      setTimeout(() => {
        const section = document.getElementById("history-section");
        section?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const section = document.getElementById("history-section");
      section?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    // CacheProvider דואג שכל העיצוב יתהפך לימין (RTL)
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        {/* הגדרת כיוון כללית לאתר (RTL) */}
        <div dir="rtl">
          {/* CssBaseline מאפס עיצובי דפדפן ונותן צבע רקע אחיד לפי ה-Theme הכהה */}
          <CssBaseline />

          {/* סרגל ניווט עליון (Navbar) קבוע בראש הדף */}
          <AppBar
            position="sticky"
            elevation={0}
            sx={{
              backgroundColor: "#0B0F19", // רקע כהה "סטודיו"
              borderBottom: "1px solid #1F2937",
              color: "white",
            }}
          >
            <Toolbar>
              {/* לוגו האתר - לחיצה עליו מחזירה למסך הראשי */}
              <Typography
                variant="h5"
                sx={{
                  flexGrow: 1,
                  fontWeight: "900",
                  color: "primary.main",
                  cursor: "pointer",
                }}
                onClick={() => setView("dashboard")}
              >
                LEARN WITH AI
              </Typography>

              {/* הצגת כפתורים רק במידה והמשתמש מחובר למערכת */}
              {userInfo && (
                <Stack direction="row" spacing={2} alignItems="center">
                  
                  {/* לוגיקת אבטחה: לחצן פאנל הניהול יופיע רק אם תפקיד המשתמש הוא admin */}
                  {userInfo.role === "admin" && (
                    <Button
                      onClick={() => setView("admin")}
                      variant={view === "admin" ? "contained" : "outlined"}
                      color="secondary"
                      size="small"
                    >
                      פאנל ניהול
                    </Button>
                  )}

                  {/* כפתור גלילה להיסטוריה האישית */}
                  <Button
                    onClick={scrollToHistory}
                    color="inherit"
                    sx={{ fontWeight: "600" }}
                  >
                    ההיסטוריה שלי
                  </Button>

                  {/* בועה מעוצבת המציגה את שם המשתמש המחובר */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      border: "1px solid rgba(255,255,255,0.2)",
                      px: 2,
                      py: 0.5,
                      borderRadius: 3,
                      bgcolor: "rgba(255,255,255,0.05)",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: "600", color: "white" }}
                    >
                      {userInfo.name}
                    </Typography>
                  </Box>
                </Stack>
              )}
            </Toolbar>
          </AppBar>

          {/* האזור המרכזי של הדף (Container) */}
          <Container maxWidth="lg">
            {/* 
              לוגיקת הצגת מסכים:
              1. אם אין פרטי משתמש (לא מחובר) -> הצג את מסך הכניסה/הרשמה (Auth)
              2. אם המשתמש מחובר -> בדוק את המשתנה view והצג Dashboard או AdminPanel
            */}
            {!userInfo ? (
              <Auth />
            ) : (
              <Box sx={{ mt: 2 }}>
                {view === "dashboard" ? <Dashboard /> : <AdminPanel />}
              </Box>
            )}
          </Container>

          {/* פוטר (Footer) פשוט בתחתית הדף */}
          <Box sx={{ py: 6, textAlign: "center", opacity: 0.3 }}>
            <Typography variant="caption">© 2024 AI Learning Platform - Practec Task</Typography>
          </Box>
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}

export default App;