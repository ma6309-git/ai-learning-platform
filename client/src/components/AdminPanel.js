import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminData } from "../redux/learningSlice";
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
  Chip,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

const AdminPanel = () => {
  const dispatch = useDispatch();
  const { adminData, loading } = useSelector((state) => state.learning);

  // State לצפייה בתשובה המלאה
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchAdminData());
  }, [dispatch]);

  const handleViewResponse = (item) => {
    setSelectedPrompt(item);
    setOpenDialog(true);
  };

  if (loading)
    return (
      <Box textAlign="center" mt={10}>
        <Typography>טוען נתונים...</Typography>
      </Box>
    );

  return (
    <Container maxWidth="lg" sx={{ mt: 5, pb: 5 }}>
      <Paper
        elevation={4}
        sx={{ p: 4, borderRadius: 5, bgcolor: "background.paper" }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 4, color: "primary.main" }}
        >
          פאנל ניהול: מעקב למידה גלובלי
        </Typography>

        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: "rgba(255,255,255,0.05)" }}>
              <TableRow>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>
                  משתמש
                </TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>
                  טלפון
                </TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>
                  השאלה
                </TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>
                  תאריך
                </TableCell>
                <TableCell sx={{ color: "primary.main", fontWeight: "bold" }}>
                  תשובה
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {adminData &&
                adminData.map((item) => (
                  <TableRow key={item._id} hover>
                    <TableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        {/* אם המשתמש נמחק או לא קיים, נציג 'משתמש לא ידוע' */}
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            bgcolor: "secondary.main",
                          }}
                        >
                          {item.user_id?.name?.charAt(0) || "?"}
                        </Avatar>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {item.user_id?.name || "משתמש לא קיים"}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{item.user_id?.phone || "---"}</TableCell>
                    <TableCell
                      sx={{
                        maxWidth: 200,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {item.prompt}
                    </TableCell>
                    <TableCell>
                      {new Date(item.created_at).toLocaleDateString("he-IL")}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleViewResponse(item)}
                      >
                        צפה בתשובת ה-AI
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        {adminData.length === 0 && (
          <Typography sx={{ mt: 5, textAlign: "center" }} color="textSecondary">
            אין עדיין פעילות במערכת להצגה.
          </Typography>
        )}
      </Paper>

      {/* חלון קופץ לצפייה בשיעור המלא שה-AI נתן */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="md"
      >
        {selectedPrompt && (
          <>
            <DialogTitle
              sx={{ fontWeight: "bold", borderBottom: "1px solid #eee" }}
            >
              שיעור עבור: {selectedPrompt.user_id?.name || "משתמש"}
            </DialogTitle>
            <DialogContent dividers sx={{ bgcolor: "#111827", color: "white" }}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", mb: 1, color: "secondary.main" }}
              >
                השאלה:
              </Typography>

              {/* כאן התיקון - שינוי הרקע לכהה והוספת מסגרת עדינה */}
              <Typography
                sx={{
                  mb: 3,
                  p: 2,
                  bgcolor: "#0B0F19", // רקע שחור עמוק
                  color: "white", // טקסט לבן
                  borderRadius: 2,
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {selectedPrompt.prompt}
              </Typography>

              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", mb: 1, color: "primary.main" }}
              >
                תשובת ה-AI:
              </Typography>
              <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.8 }}>
                {selectedPrompt.response || "לא התקבלה תשובה"}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)} variant="contained">
                סגור
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default AdminPanel;
