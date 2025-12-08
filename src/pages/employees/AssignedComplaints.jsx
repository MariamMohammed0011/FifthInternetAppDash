import { useEffect, useRef, useState } from "react";
import { useComplaintsService } from "../../services/complaintsService";
import {
  Box,
  CircularProgress,
  Typography,
  Stack,
  Button,
  Modal,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
} from "@mui/material";
import Header from "../../components/Header.jsx";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import CategoryIcon from "@mui/icons-material/Category";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import RoomIcon from "@mui/icons-material/Room";
import EventIcon from "@mui/icons-material/Event";
import FlagIcon from "@mui/icons-material/Flag";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AssignedComplaints() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [openPreview, setOpenPreview] = useState(false);

  const {
    fetchEmployeeComplaints,
    requestEdit,
    updateComplaintStatus,
    addNoteToComplaint,
  } = useComplaintsService();

  const [selectedComplaintId, setSelectedComplaintId] = useState(null);

  const [openStatusModal, setOpenStatusModal] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(false);

  const [openNoteModal, setOpenNoteModal] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [loadingNote, setLoadingNote] = useState(false);
  const [selectedComplaintForNote, setSelectedComplaintForNote] =
    useState(null);
  const [openActionModal, setOpenActionModal] = useState(false);
  const [selectedComplaintForAction, setSelectedComplaintForAction] =
    useState(null);

  const timerRef = useRef(null);

  useEffect(() => {
    loadData();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const loadData = async () => {
    try {
      const res = await fetchEmployeeComplaints();

      if (!res || !Array.isArray(res.complaints)) {
        console.warn("fetchEmployeeComplaints returned unexpected data:", res);
        setErrorMsg("الاستجابة من الخادم غير صحيحة.");
        return;
      }

      setData(res);
    } catch (err) {
      console.error(err);
      setErrorMsg("فشل في جلب الشكاوي (تحقق من الخادم / التوكن).");
    } finally {
      setLoading(false);
    }
  };
  const handleChangeStatus = async (complaintId) => {
    try {
      const res = await requestEdit(complaintId);
      toast.success("تم حجز الشكوى بنجاح، يمكنك تعديل حالتها الآن.");

      console.log("LOCK GRANTED FOR:", complaintId);
      setSelectedComplaintForAction(complaintId);
      setOpenActionModal(true);
    } catch (err) {
      if (err?.response?.status === 409) {
        toast.error("لا يمكن تعديل هذه الشكوى لأنها محجوزة لموظف آخر.");
      } else {
        toast.error("حدث خطأ أثناء محاولة حجز الشكوى.");
      }
    }
  };

  const handleSelectStatus = async (statusId) => {
    if (!selectedComplaintId) return;

    try {
      setLoadingStatus(true);

      const res = await updateComplaintStatus({
        complaintId: selectedComplaintId,
        statusId,
      });

      toast.success("تم تحديث الحالة بنجاح");
      await loadData();
      setOpenStatusModal(false);
      setSelectedComplaintId(null);
    } catch (err) {
      const status = err?.response?.status;

      if (status === 409) {
        toast.error("لا يمكن تعديل الشكوى — محجوزة لموظف آخر.");
      } else {
        toast.error("حدث خطأ أثناء تحديث الحالة.");
      }
    } finally {
      setLoadingStatus(false);
    }
  };

  const handleAddNote = async () => {
    if (!selectedComplaintForNote || !noteText.trim())
      return toast.error("يرجى كتابة الملاحظة");

    console.log(
      "ADDING NOTE TO COMPLAINT:",
      selectedComplaintForNote,
      noteText
    );

    try {
      setLoadingNote(true);
      const res = await addNoteToComplaint({
        complaintId: selectedComplaintForNote,
        Notes: noteText,
      });

      console.log("NOTE ADDED RESPONSE:", res);

      toast.success("تمت إضافة الملاحظة بنجاح");
      setOpenNoteModal(false);
      setSelectedComplaintForNote(null);
      setNoteText("");
      await loadData();
    } catch (err) {
      const status = err?.response?.status;
      if (status === 401) toast.error("غير مصرح، يرجى تسجيل الدخول مجددًا");
      else toast.error("حدث خطأ أثناء إضافة الملاحظة");
    } finally {
      setLoadingNote(false);
    }
  };

  const openImage = (url) => {
    setPreviewImage(url);
    setOpenPreview(true);
  };

  const closeImage = () => {
    setOpenPreview(false);
    setPreviewImage(null);
  };

  if (loading)
    return (
      <Box textAlign="center" mt={10}>
        <CircularProgress />
      </Box>
    );

  if (errorMsg)
    return (
      <Typography textAlign="center" mt={10} color="error">
        {errorMsg}
      </Typography>
    );

  if (!data?.complaints?.length)
    return (
      <Typography textAlign="center" mt={10}>
        لا توجد شكاوي حالياً.
      </Typography>
    );

  return (
    <Box
      sx={{
        width: "85%",
        mx: "auto",
        mt: 4,
        mb: 6,
        fontFamily: "Tajawal, Segoe UI, sans-serif",
      }}
    >
      <Header
        title="الشكاوي المخصصة لك"
        subTitle={`إجمالي الشكاوي: ${data.total ?? data.complaints.length}`}
      />

      <Stack spacing={3}>
        {data.complaints.map((c) => {
          const images = [c.image1, c.image2, c.image3]
            .filter(Boolean)
            .map((p) =>
              p.startsWith("http")
                ? p
                : `https://localhost:44352/${p.replace(/\\/g, "/")}`
            );

          return (
            <Accordion
              key={c.id}
              sx={{
                direction: "rtl",
                borderRadius: 4,
                background: "#FFFFFF",
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                border: "1px solid #E3EAF3",
                overflow: "hidden",
                transition: "0.3s",
                "&:hover": {
                  boxShadow: "0 6px 22px rgba(0,0,0,0.10)",
                  transform: "scale(1.01)",
                },
              }}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreIcon sx={{ color: "#1E88E5", fontSize: "2rem" }} />
                }
                sx={{
                  background: "linear-gradient(135deg, #F0F4FF, #E9F1FF)",
                  borderBottom: "1px solid #E3EAF3",
                  p: 2.5,
                }}
              >
                <Stack spacing={1} width="100%">
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CategoryIcon sx={{ color: "#0D3B66" }} />
                      <Typography fontWeight="700" color="#0D3B66">
                        نوع الشكوى:
                      </Typography>
                      <Typography>{c.complaintsType}</Typography>
                    </Stack>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      <AccountBalanceIcon sx={{ color: "#37474F" }} />
                      <Typography fontWeight="700">الجهة:</Typography>
                      <Typography>{c.governmentAgencyName}</Typography>
                    </Stack>
                  </Stack>

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <FlagIcon sx={{ color: "#1B5E20" }} />
                      <Typography fontWeight="700">الحالة:</Typography>

                      <Box
                        sx={{
                          px: 2,
                          py: 0.5,
                          borderRadius: "12px",
                          fontSize: "0.85rem",
                          fontWeight: "700",
                          backgroundColor:
                            c.statusName === "مغلقة"
                              ? "#E8F5E9"
                              : c.statusName === "قيد المعالجة"
                              ? "#FFF3E0"
                              : "#E3F2FD",
                          color:
                            c.statusName === "مغلقة"
                              ? "#2E7D32"
                              : c.statusName === "قيد المعالجة"
                              ? "#EF6C00"
                              : "#1E88E5",
                        }}
                      >
                        {c.statusName}
                      </Box>
                    </Stack>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      <EventIcon sx={{ color: "#0D3B66" }} />
                      <Typography fontWeight="700">التاريخ:</Typography>
                      <Typography>{c.date}</Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={1}>
                    <RoomIcon sx={{ color: "#B71C1C" }} />
                    <Typography fontWeight="700">الموقع:</Typography>
                    <Typography>{c.location}</Typography>
                  </Stack>
                </Stack>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  bgcolor: "#FFFFFF",
                  fontSize: "0.95rem",
                  color: "#1F2937",
                  p: 3,
                }}
              >
                <Typography mb={1}>
                  <strong>الموقع:</strong> {c.location}
                </Typography>

                <Typography mb={1}>
                  <strong>التاريخ:</strong> {c.date}
                </Typography>

                <Typography mb={2} lineHeight={1.8}>
                  <strong>الوصف:</strong> {c.description}
                </Typography>

                <Typography mb={2} sx={{ color: "#5C677D" }}>
                  <strong>مقدم الشكوى:</strong> {c.user?.name} — {c.user?.email}
                </Typography>

                {images.length > 0 && (
                  <Box sx={{ width: 260, my: 2 }}>
                    <Swiper
                      modules={[Pagination]}
                      pagination={{ clickable: true }}
                      slidesPerView={1}
                      spaceBetween={8}
                      style={{ height: 160 }}
                    >
                      {images.map((img, idx) => (
                        <SwiperSlide key={idx}>
                          <img
                            src={img}
                            onClick={() => openImage(img)}
                            style={{
                              width: "100%",
                              height: "160px",
                              objectFit: "cover",
                              borderRadius: 8,
                              cursor: "pointer",
                              border: "1px solid #E0E6ED",
                            }}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </Box>
                )}

                {c.pdfFile && (
                  <Button
                    component="a"
                    href={
                      c.pdfFile.startsWith("http")
                        ? c.pdfFile
                        : `https://localhost:44352/${c.pdfFile.replace(
                            /\\/g,
                            "/"
                          )}`
                    }
                    target="_blank"
                    variant="contained"
                    sx={{
                      bgcolor: "#0D3B66",
                      textTransform: "none",
                      width: "100%",
                      borderRadius: 2,
                      mb: 2,
                      fontWeight: 600,
                      ":hover": { bgcolor: "#092947" },
                    }}
                  >
                    عرض ملف PDF
                  </Button>
                )}

                <Button
                  variant="contained"
                  onClick={() => handleChangeStatus(c.id)}
                  sx={{
                    bgcolor: "#1B5E20",
                    textTransform: "none",
                    fontWeight: 600,
                    ":hover": { bgcolor: "#124018" },
                  }}
                >
                  تعديل الشكوى
                </Button>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Stack>

      <Modal disableEnforceFocus open={openPreview} onClose={closeImage}>
        <Box
          sx={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "90%",
            maxWidth: 900,
            outline: "none",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 2,
          }}
        >
          <img
            src={previewImage}
            alt="preview"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: 12,
              boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
            }}
          />
        </Box>
      </Modal>
      <Modal
        disableEnforceFocus
        open={openStatusModal}
        onClose={() => {
          setOpenStatusModal(false);
          setSelectedComplaintId(null);
        }}
      >
        <Box
          sx={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "white",
            p: 4,
            borderRadius: 3,
            width: 350,
            textAlign: "center",
            boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          }}
        >
          <Typography variant="h6" mb={2}>
            اختر حالة الشكوى
          </Typography>
          <Stack spacing={2}>
            <Button
              variant="contained"
              onClick={() => handleSelectStatus(1)}
              disabled={loadingStatus}
            >
              جديدة
            </Button>

            <Button
              variant="contained"
              onClick={() => handleSelectStatus(2)}
              disabled={loadingStatus}
              sx={{ bgcolor: "#FB8C00", ":hover": { bgcolor: "#EF6C00" } }}
            >
              قيد المعالجة
            </Button>

            <Button
              variant="contained"
              onClick={() => handleSelectStatus(3)}
              disabled={loadingStatus}
              sx={{ bgcolor: "#2E7D32", ":hover": { bgcolor: "#1B5E20" } }}
            >
              منجزة
            </Button>

            <Button
              variant="contained"
              onClick={() => handleSelectStatus(4)}
              disabled={loadingStatus}
              sx={{ bgcolor: "#C62828", ":hover": { bgcolor: "#8E0000" } }}
            >
              مرفوضة
            </Button>
          </Stack>
        </Box>
      </Modal>
      <Modal
        open={openNoteModal}
        onClose={() => {
          setOpenNoteModal(false);
          setSelectedComplaintForNote(null);
          setNoteText("");
        }}
      >
        <Box
          sx={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "white",
            p: 4,
            borderRadius: 3,
            width: { xs: 300, sm: 400, md: 500 },
            maxHeight: "80vh",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            overflow: "auto",
            boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          }}
        >
          <Typography variant="h6" mb={1} textAlign="center">
            إضافة ملاحظة
          </Typography>

          <TextField
            multiline
            minRows={6}
            maxRows={12}
            fullWidth
            variant="outlined"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="اكتب ملاحظتك هنا..."
          />

          <Button
            variant="contained"
            onClick={handleAddNote}
            disabled={loadingNote}
          >
            حفظ الملاحظة
          </Button>
        </Box>
      </Modal>
      <Modal
        disableEnforceFocus
        open={openActionModal}
        onClose={() => {
          setOpenActionModal(false);
          setSelectedComplaintForAction(null);
        }}
      >
        <Box
          sx={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "white",
            p: 4,
            borderRadius: 3,
            width: { xs: 300, sm: 350 },
            display: "flex",
            flexDirection: "column",
            gap: 2,
            textAlign: "center",
            boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          }}
        >
          <Typography variant="h6" mb={2}>
            اختر الإجراء
          </Typography>

          <Button
            variant="contained"
            onClick={() => {
              setOpenActionModal(false);
              setSelectedComplaintId(selectedComplaintForAction);
              setOpenStatusModal(true); // فتح مودال تغيير الحالة
            }}
          >
            تغيير الحالة
          </Button>

          <Button
            variant="contained"
            onClick={() => {
              setOpenActionModal(false);
              setSelectedComplaintForNote(selectedComplaintForAction);
              setNoteText("");
              setOpenNoteModal(true);
            }}
          >
            إضافة ملاحظة
          </Button>
        </Box>
      </Modal>
    </Box>
  );
}
