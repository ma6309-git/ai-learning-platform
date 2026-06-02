import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  fetchSubCategories,
  askAI,
  resetAIResponse,
  fetchUserHistory,
} from "../redux/learningSlice";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardActionArea,
  Button,
  TextField,
  Paper,
  CircularProgress,
  Container,
  Stack,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Avatar,
  Fade,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import HistoryEduIcon from "@mui/icons-material/HistoryEdu";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const steps = ["בחר קטגוריה", "בחר תת-נושא", "צור שיעור AI"];

const Dashboard = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const { categories, subCategories, aiResponse, userHistory, loading } =
    useSelector((state) => state.learning);

  const [activeStep, setActiveStep] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSub, setSelectedSub] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [openHistoryDialog, setOpenHistoryDialog] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
    if (userInfo) dispatch(fetchUserHistory(userInfo._id));
  }, [dispatch, userInfo]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    dispatch(fetchSubCategories(cat._id));
    setActiveStep(1);
  };

  const handleSubSelect = (sub) => {
    setSelectedSub(sub);
    setPrompt("");
    dispatch(resetAIResponse());
    setActiveStep(2);
  };

  const handleSendPrompt = () => {
    dispatch(
      askAI({
        user_id: userInfo._id,
        category_id: selectedCategory._id,
        sub_category_id: selectedSub._id,
        prompt: prompt,
      }),
    ).then(() => dispatch(fetchUserHistory(userInfo._id)));
  };

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      {/* כותרת עליונה */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography
          variant="h2"
          sx={{
            mb: 1,
            background: "linear-gradient(45deg, #8B5CF6, #06B6D4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          STUDIO LEARN AI
        </Typography>
        <Typography color="text.secondary">
          שלום {userInfo?.name}, מה נחקור היום?
        </Typography>
      </Box>

      {/* ה-Stepper (החזרנו את השלבים) */}
      <Box sx={{ width: "100%", mb: 8 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel
                StepIconProps={{
                  sx: {
                    "&.Mui-active": { color: "secondary.main" },
                    "&.Mui-completed": { color: "primary.main" },
                  },
                }}
                sx={{
                  "& .MuiStepLabel-label": { color: "text.secondary" },
                  "& .MuiStepLabel-label.Mui-active": {
                    color: "white",
                    fontWeight: "bold",
                  },
                }}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* תוכן השלבים */}
      <Box sx={{ minHeight: "350px" }}>
        {activeStep === 0 && (
          <Fade in={true}>
            <Grid container spacing={3} justifyContent="center">
              {categories.map((cat) => (
                <Grid item xs={12} sm={4} key={cat._id}>
                  <Card
                    sx={{
                      bgcolor: "background.paper",
                      border: "1px solid rgba(255,255,255,0.1)",
                      "&:hover": {
                        borderColor: "primary.main",
                        transform: "translateY(-5px)",
                        transition: "0.3s",
                      },
                    }}
                  >
                    <CardActionArea
                      onClick={() => handleCategorySelect(cat)}
                      sx={{ p: 5, textAlign: "center" }}
                    >
                      <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                        {cat.name}
                      </Typography>
                    </CardActionArea>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Fade>
        )}

        {activeStep === 1 && (
          <Fade in={true}>
            <Box textAlign="center">
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => setActiveStep(0)}
                sx={{ mb: 4, color: "secondary.main" }}
              >
                חזור לקטגוריות
              </Button>
              <Grid container spacing={2} justifyContent="center">
                {subCategories.map((sub) => (
                  <Grid item xs={12} sm={3} key={sub._id}>
                    <Card
                      variant="outlined"
                      sx={{ "&:hover": { bgcolor: "rgba(255,255,255,0.05)" } }}
                    >
                      <CardActionArea
                        onClick={() => handleSubSelect(sub)}
                        sx={{ p: 3, textAlign: "center" }}
                      >
                        <Typography variant="body1" sx={{ fontWeight: "600" }}>
                          {sub.name}
                        </Typography>
                      </CardActionArea>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Fade>
        )}

        {activeStep === 2 && (
          <Fade in={true}>
            <Box sx={{ maxWidth: 800, mx: "auto" }}>
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => setActiveStep(1)}
                sx={{ mb: 3, color: "secondary.main" }}
              >
                חזור לנושאים
              </Button>
              <Paper sx={{ p: 5, bgcolor: "#1E293B", borderRadius: 4 }}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
                  שאל שאלה על {selectedSub?.name}:
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="הכנס שאלה..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  sx={{ mb: 3, bgcolor: "#0F172A", borderRadius: 2 }}
                />
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleSendPrompt}
                  disabled={loading || !prompt}
                  sx={{
                    height: 55,
                    fontSize: "1.1rem",
                    boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)",
                  }}
                >
                  {loading ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "חולל שיעור חכם"
                  )}
                </Button>
              </Paper>
              {aiResponse && (
                <Paper
                  sx={{
                    mt: 4,
                    p: 4,
                    bgcolor: "#0F172A",
                    borderLeft: "5px solid #06B6D4",
                  }}
                >
                  <Typography
                    variant="h6"
                    color="secondary"
                    sx={{
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <AutoAwesomeIcon /> השיעור שלך:
                  </Typography>
                  <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.8 }}>
                    {aiResponse.response}
                  </Typography>
                </Paper>
              )}
            </Box>
          </Fade>
        )}
      </Box>

      {/* היסטוריה בשורות ארוכות */}
      <Divider sx={{ my: 10, opacity: 0.1 }} />
      <Box id="history-section">
        <Typography
          variant="h4"
          sx={{
            mb: 4,
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <HistoryEduIcon color="primary" fontSize="large" /> היסטוריית למידה
        </Typography>
        <Stack spacing={1.5}>
          {userHistory.map((item) => (
            <Paper
              key={item._id}
              sx={{
                p: 2.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                bgcolor: "background.paper",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.03)",
                  borderColor: "primary.main",
                },
              }}
            >
              <Box sx={{ flex: 1, pr: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  {new Date(item.created_at).toLocaleDateString("he-IL")}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700 }}>
                  {item.prompt}
                </Typography>
              </Box>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => {
                  setSelectedHistoryItem(item);
                  setOpenHistoryDialog(true);
                }}
              >
                צפה בשיעור
              </Button>
            </Paper>
          ))}
        </Stack>
      </Box>

      {/* Dialog */}
      <Dialog
        open={openHistoryDialog}
        onClose={() => setOpenHistoryDialog(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle
          sx={{ bgcolor: "#111827", fontWeight: "bold", color: "primary.main" }}
        >
          שיעור בנושא: {selectedHistoryItem?.prompt}
        </DialogTitle>

        <DialogContent dividers sx={{ bgcolor: "#0B0F19", color: "white" }}>
          <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.8 }}>
            {selectedHistoryItem?.response}
          </Typography>
        </DialogContent>

        <DialogActions sx={{ bgcolor: "#111827" }}>
          <Button
            onClick={() => setOpenHistoryDialog(false)}
            variant="contained"
          >
            סגור
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Dashboard;
