import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminData } from "../redux/learningSlice";
// ייבוא רכיבי עיצוב מתוך Material UI
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Container,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

const AdminPanel = () => {
  const dispatch = useDispatch();
  
  // משיכת נתונים מהמחסן המרכזי (Redux): רשימת כל השאלות של כולם ומצב טעינה
  const { adminData, loading } = useSelector((state) => state.learning);

  // State מקומי לניהול החלון הקופץ (Dialog): 
  // selectedPrompt ישמור את השאלה הספציפית שעליה לחצנו
  // openDialog שולט אם החלון פתוח או סגור
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  // useEffect מריץ את הפקודה להבאת הנתונים מהשרת ברגע שהדף נטען
  useEffect(() => {
    dispatch(fetchAdminData());
  }, [dispatch]);

  // פונקציה שמופעלת בלחיצה על כפתור "צפה בתשובה"
  // היא שומרת את פרטי השורה שנבחרה ופותחת את המודאל (החלון הקופץ)
  const handleViewResponse = (item) => {
    setSelectedPrompt(item);
    setOpenDialog(true);
  };

  // אם הנתונים עדיין נמשכים מהשרת, נציג הודעת טעינה פשוטה
  if (loading)
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h6">טוען נתונים מהמערכת...</Typography>
      </Box>
    );

  return (
    <Container maxWidth="lg" sx={{ mt: 5, pb: 5 }}>
      {/* כרטיס ראשי שעוטף את הטבלה עם עיצוב כהה */}
      <Paper
        elevation={4}
        sx={{ p: 4, borderRadius: 5, bgcolor: "background.paper", border: '1px solid rgba(255,255,255,0.05)' }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 4, color: "primary.main" }}
        >
          פאנל ניהול: מעקב למידה גלובלי
        </Typography>

        {/* מבנה הטבלה להצגת המידע */}
        <TableContainer>
          <Table>
            {/* כותרות הטבלה - רקע כהה מעט יותר להפרדה */}
            <TableHead sx={{ bgcolor: "rgba(255,255,255,0.05)" }}>
              <TableRow>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>משתמש</TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>טלפון</TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>השאלה</TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>תאריך</TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>תשובה</TableCell>
              </TableRow>
            </TableHead>
            
            <TableBody>
              {/* מעבר על כל השאלות שחזרו מהשרת ויצירת שורה לכל אחת */}
              {adminData && adminData.map((item) => (
                  <TableRow key={item._id} hover sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' } }}>
                    {/* עמודת משתמש עם אווטאר (עיגול עם אות ראשונה) */}
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: "secondary.main", fontSize: '0.9rem' }}>
                          {item.user_id?.name?.charAt(0) || "?"}
                        </Avatar>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {item.user_id?.name || "משתמש לא קיים"}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>{item.user_id?.phone || "---"}</TableCell>

                    {/* הצגת השאלה עם קיצור (שלוש נקודות) אם היא ארוכה מדי */}
                    <TableCell
                      sx={{
                        maxWidth: 200,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        direction: 'rtl'
                      }}
                    >
                      {item.prompt}
                    </TableCell>

                    {/* המרת התאריך מפורמט מחשב לפורמט עברי רגיל */}
                    <TableCell>
                      {new Date(item.created_at).toLocaleDateString("he-IL")}
                    </TableCell>

                    {/* כפתור שפותח את תשובת ה-AI המלאה בתוך מודאל */}
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleViewResponse(item)}
                        sx={{ borderRadius: 2 }}
                      >
                        צפה בתשובה
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* אם אין נתונים בכלל, נציג הודעה מתאימה */}
        {adminData.length === 0 && (
          <Typography sx={{ mt: 5, textAlign: "center" }} color="textSecondary">
            אין עדיין פעילות במערכת להצגה.
          </Typography>
        )}
      </Paper>

      {/* --- חלון קופץ (Dialog) לצפייה בפרטים המלאים --- */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="md"
      >
        {selectedPrompt && (
          <>
            <DialogTitle sx={{ fontWeight: "bold", bgcolor: "#111827", color: 'primary.main' }}>
              שיעור עבור: {selectedPrompt.user_id?.name || "משתמש"}
            </DialogTitle>
            
            <DialogContent dividers sx={{ bgcolor: "#0B0F19", color: "white" }}>
              {/* הצגת השאלה המקורית בתוך מלבן כהה ומובלט */}
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1, color: "secondary.main" }}>
                השאלה המקורית:
              </Typography>
              <Typography
                sx={{
                  mb: 4,
                  p: 2,
                  bgcolor: "#111827",
                  borderRadius: 2,
                  border: "1px solid rgba(255,255,255,0.1)",
                  direction: 'rtl',
                  unicodeBidi: 'plaintext'
                }}
              >
                {selectedPrompt.prompt}
              </Typography>

              {/* הצגת תשובת ה-AI בפורמט קריא עם מרווח בין השורות */}
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1, color: "primary.main" }}>
                תשובת ה-AI המלאה:
              </Typography>
              <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.8, direction: 'rtl' }}>
                {selectedPrompt.response || "לא התקבלה תשובה מהשרת"}
              </Typography>
            </DialogContent>

            <DialogActions sx={{ bgcolor: "#111827" }}>
              <Button onClick={() => setOpenDialog(false)} variant="contained" sx={{ fontWeight: 'bold' }}>
                סגור חלון
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default AdminPanel;