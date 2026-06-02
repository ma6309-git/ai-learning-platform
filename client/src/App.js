import React, { useState, useRef } from "react"; // הוספנו את useState כאן
import { useSelector } from "react-redux";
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

// הגדרות RTL (עברית)
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

import theme from "./theme";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";
import AdminPanel from "./components/AdminPanel"; // ודאי שייבאת את האדמין

// יצירת ה-Cache עבור עיצוב מימין לשמאל
const cacheRtl = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

function App() {
  // --- כאן הגדרת המשתנים שחסרו לך ---
  const [view, setView] = useState("dashboard"); // 'dashboard' או 'admin'
  const { userInfo } = useSelector((state) => state.user);
  const historyRef = useRef(null);

  // פונקציה לגלילה חלקה להיסטוריה
  const scrollToHistory = () => {
    // אם אנחנו באדמין, קודם נעבור לדאשבורד ואז נגלול
    if (view !== "dashboard") {
      setView("dashboard");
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
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <div dir="rtl">
          <CssBaseline />
          <AppBar
            position="sticky"
            elevation={0}
            sx={{
              backgroundColor: "#0B0F19",
              borderBottom: "1px solid #1F2937",
              color: "white",
            }}
          >
            <Toolbar>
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

              {userInfo && (
                <Stack direction="row" spacing={2} alignItems="center">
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

                  <Button
                    onClick={scrollToHistory}
                    color="inherit"
                    sx={{ fontWeight: "600" }}
                  >
                    ההיסטוריה שלי
                  </Button>

                  {/* תיקון הבועה הלבנה: שינוי לכהה עם מסגרת */}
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

          <Container maxWidth="lg">
            {!userInfo ? (
              <Auth />
            ) : (
              <Box sx={{ mt: 2 }}>
                {/* כאן מתבצעת ההחלפה בין המסכים */}
                {view === "dashboard" ? <Dashboard /> : <AdminPanel />}
              </Box>
            )}
          </Container>

          <Box sx={{ py: 6, textAlign: "center", opacity: 0.3 }}>
            <Typography variant="caption">© 2024 AI Learning MVP</Typography>
          </Box>
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}

export default App;
