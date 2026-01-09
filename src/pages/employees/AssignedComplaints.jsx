import { useEffect, useReducer, useState } from "react";
import { useComplaintsService } from "../../services/complaintsService";
import {
  Box,
  Typography,
  Stack,
  Button,
  TextField,
  Chip,
  Tabs,
  Tab,
  Drawer,
  Skeleton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Pagination,
} from "@mui/material";
import Header from "../../components/Header.jsx";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const initialState = {
  data: null,
  loading: true,
  errorMsg: "",
  modal: { type: null, complaintId: null },
  actionModal: { open: false, complaintId: null },
  noteText: "",
  loadingStatus: false,
  loadingNote: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_DATA":
      return { ...state, data: action.payload, loading: false };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, errorMsg: action.payload, loading: false };
    case "OPEN_MODAL":
      return { ...state, modal: action.payload };
    case "CLOSE_MODAL":
      return {
        ...state,
        modal: { type: null, complaintId: null },
        noteText: "",
      };
    case "SET_NOTE_TEXT":
      return { ...state, noteText: action.payload };
    case "SET_LOADING_STATUS":
      return { ...state, loadingStatus: action.payload };
    case "SET_LOADING_NOTE":
      return { ...state, loadingNote: action.payload };

    // 🔥 هنا نضيفها
    case "SET_ACTION_MODAL":
      return { ...state, actionModal: action.payload };

    default:
      return state;
  }
}

import HistoryToggleOffOutlinedIcon from "@mui/icons-material/HistoryToggleOffOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import AddLocationOutlinedIcon from "@mui/icons-material/AddLocationOutlined";
import WrapTextOutlinedIcon from "@mui/icons-material/WrapTextOutlined";

export default function AssignedComplaints() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [tabIndex, setTabIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [page, setPage] = useState(1);
  const itemsPerPage = 6;
const [editImagesOpen, setEditImagesOpen] = useState(false);
const [editPdfOpen, setEditPdfOpen] = useState(false);
const [newImages, setNewImages] = useState([]);
const [newPdf, setNewPdf] = useState(null);
const [savingFiles, setSavingFiles] = useState(false);


  const {
    fetchEmployeeComplaints,
    requestEdit,
    updateComplaintStatus,
    addNoteToComplaint,
    requestAdditionalInfo,
     updateComplaintImages, 
    updateComplaintPdf,  
  } = useComplaintsService();

  useEffect(() => {
    loadData();

    const intervalId = setInterval(loadData, 300000);

    return () => clearInterval(intervalId);
  }, []);

  const loadData = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await fetchEmployeeComplaints();
      if (!res || !Array.isArray(res.complaints)) {
        dispatch({
          type: "SET_ERROR",
          payload: "الاستجابة من الخادم غير صحيحة.",
        });
        return;
      }

      const complaints = res.complaints.map((complaint) => {
        let imagesArray = [];

        if (complaint.images) {
          // إذا كانت string
          if (typeof complaint.images === "string") {
            try {
              // إزالة الأقواس وتحويل backslash
              imagesArray = complaint.images
                .replace(/^\[|\]$/g, "") // إزالة الأقواس []
                .split(/","/) // تقسيم على `","`
                .map((p) => p.replace(/\\+/g, "/").replace(/"/g, "")) // تحويل backslash
                .map((p) => `https://localhost:44352/${p}`);
            } catch (err) {
              console.error("فشل تحويل الصور:", err, complaint.images);
            }
          }
          // إذا كانت array أصلًا
          else if (Array.isArray(complaint.images)) {
            imagesArray = complaint.images.map((p) =>
              p.startsWith("http")
                ? p
                : `https://localhost:44352/${p.replace(/\\/g, "/")}`
            );
          }
        }

        return {
          ...complaint,
          images: imagesArray,
        };
      });

      dispatch({ type: "SET_DATA", payload: { ...res, complaints } });
    } catch (err) {
      console.log(err);
      dispatch({
        type: "SET_ERROR",
        payload: "فشل في جلب الشكاوي (تحقق من الخادم / التوكن).",
      });
    }
  };

  const openDrawerWithComplaint = (complaint) => {
    setSelectedComplaint(complaint);
    setTabIndex(0);
    setDrawerOpen(true);
  };

  const handleChangeStatus = async (complaintId) => {
    try {
      await requestEdit(complaintId);
      toast.success("تم حجز الشكوى بنجاح، يمكنك تعديل حالتها الآن.");
      dispatch({
        type: "OPEN_MODAL",
        payload: { type: "status", complaintId },
      });
    } catch (err) {
      if (err?.response?.status === 409)
        toast.error("لا يمكن تعديل هذه الشكوى لأنها محجوزة لموظف آخر.");
      else toast.error("حدث خطأ أثناء محاولة حجز الشكوى.");
    }
  };
  const handleSelectStatus = async (statusId) => {
    const complaintId = state.modal.complaintId;
    if (!complaintId) return;

    const newStatusId = Number(statusId);

    console.log("SENT TO API:", newStatusId, typeof newStatusId);

    dispatch({ type: "SET_LOADING_STATUS", payload: true });
    try {
      await updateComplaintStatus({ complaintId, NewStatusId: newStatusId });

      toast.success("تم تحديث الحالة بنجاح");
      await loadData();
      dispatch({ type: "CLOSE_MODAL" });
    } catch (err) {
      const status = err?.response?.status;
      if (status === 409)
        toast.error("لا يمكن تعديل الشكوى — محجوزة لموظف آخر.");
      else toast.error("حدث خطأ أثناء تحديث الحالة.");
    } finally {
      dispatch({ type: "SET_LOADING_STATUS", payload: false });
    }
  };

  const handleAddNote = async () => {
    const complaintId = state.modal.complaintId;
    if (!complaintId || !state.noteText.trim())
      return toast.error("يرجى كتابة الملاحظة");

    dispatch({ type: "SET_LOADING_NOTE", payload: true });
    try {
      await addNoteToComplaint({ complaintId, Notes: state.noteText });
      toast.success("تمت إضافة الملاحظة بنجاح");
      await loadData();
      dispatch({ type: "CLOSE_MODAL" });
    } catch (err) {
      const status = err?.response?.status;
      if (status === 401) toast.error("غير مصرح، يرجى تسجيل الدخول مجددًا");
      else toast.error("حدث خطأ أثناء إضافة الملاحظة");
    } finally {
      dispatch({ type: "SET_LOADING_NOTE", payload: false });
    }
  };
  const handleRequestAdditionalInfo = async (complaintId, userId) => {
    console.log("📌 ComplaintId:", complaintId);
    console.log("👤 CitizenId:", userId);

    const message = "يرجى رفع مستندات إضافية بخصوص هذه الشكوى";

    try {
      await requestAdditionalInfo(complaintId, userId, message);
      toast.success("تم إرسال إشعار للمواطن لرفع مستندات إضافية");
    } catch (err) {
      console.error("❌ STATUS:", err.response?.status);
      console.error("❌ DATA:", err.response?.data);
      toast.error("حدث خطأ أثناء إرسال الطلب");
    }
  };

  const filteredComplaints = state.data?.complaints.filter((c) => {
    const matchesSearch =
      searchText === "" ||
      c.complaintsType?.toLowerCase().includes(searchText.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.statusId === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pageCount = Math.ceil((filteredComplaints?.length || 0) / itemsPerPage);
  const displayedComplaints = filteredComplaints?.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  if (state.loading)
    return (
      <Box sx={{ width: "85%", mx: "auto", mt: 4 }}>
        {[...Array(3)].map((_, idx) => (
          <Skeleton
            key={idx}
            variant="rectangular"
            height={140}
            sx={{ mb: 2 }}
          />
        ))}
      </Box>
    );

  if (state.errorMsg)
    return (
      <Typography textAlign="center" mt={10} color="error">
        {state.errorMsg}
      </Typography>
    );

  if (!state.data?.complaints?.length)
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
        subTitle={`إجمالي الشكاوي: ${
          state.data.total ?? state.data.complaints.length
        }`}
      />

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
        <TextField
          placeholder="ابحث عن الشكاوي..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          fullWidth
        />
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>الحالة</InputLabel>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            label="الحالة"
          >
            <MenuItem value="all">الكل</MenuItem>
            <MenuItem value={1}>جديدة</MenuItem>
            <MenuItem value={2}>قيد المعالجة</MenuItem>
            <MenuItem value={3}>منجزة</MenuItem>
            <MenuItem value={4}>مرفوضة</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 3,
        }}
      >
        {displayedComplaints?.map((complaint) => (
          <Box
            key={complaint.id}
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 2,
              backgroundColor: "#FFF",
              transition: "0.3s",
              border: "1px solid #f0f0f0",
              "&:hover": { transform: "translateY(-3px)", boxShadow: 6 },
            }}
          >
            <Stack spacing={1.2}>
              <Typography
                fontWeight={700}
                fontSize="1.05rem"
                color="#2c3e50"
                textAlign="right"
                display="flex"
                alignItems="center"
                justifyContent="flex-end"
                gap={1}
              >
                <span style={{ fontWeight: 500, marginRight: "4px" }}>
                  {" "}
                  {complaint.complaintsType}
                </span>
                : نوع الشكوى
                <WrapTextOutlinedIcon />
              </Typography>

              <Typography
                fontWeight={700}
                fontSize="1.05rem"
                color="#2c3e50"
                textAlign="right"
                display="flex"
                alignItems="center"
                justifyContent="flex-end"
                gap={1}
              >
                <span style={{ fontWeight: 500, marginRight: "4px" }}>
                  {" "}
                  {complaint.location}
                </span>
                :الموقع
                <AddLocationOutlinedIcon />
              </Typography>

              <Typography
                fontWeight={700}
                fontSize="1.05rem"
                color="#2c3e50"
                textAlign="right"
                display="flex"
                alignItems="center"
                justifyContent="flex-end"
                gap={1}
              >
                <span style={{ fontWeight: 500, marginRight: "4px" }}>
                  {" "}
                  {complaint.description?.slice(0, 90)}
                </span>
                :الوصف
                <DescriptionOutlinedIcon />
              </Typography>

              <Box
                sx={{
                  mt: 1,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: "#fafafa",
                  px: 1.5,
                  py: 0.8,
                  borderRadius: 2,
                }}
              >
                <Typography fontSize="0.8rem" color="text.secondary">
                  {complaint.date} <HistoryToggleOffOutlinedIcon />
                </Typography>

                <Chip
                  label={complaint.statusName}
                  size="small"
                  sx={{
                    backgroundColor:
                      complaint.statusName === "منجزة"
                        ? "#E8F5E9"
                        : complaint.statusName === "قيد المعالجة"
                        ? "#FFF8E1"
                        : complaint.statusName === "مرفوضة"
                        ? "#FDECEA"
                        : "#E3F2FD",
                    color:
                      complaint.statusName === "منجزة"
                        ? "#2E7D32"
                        : complaint.statusName === "قيد المعالجة"
                        ? "#F57C00"
                        : complaint.statusName === "مرفوضة"
                        ? "#C62828"
                        : "#1565C0",
                    fontWeight: 700,
                  }}
                />
              </Box>

              <Button
                variant="contained"
                size="small"
                sx={{
                  mt: 1,
                  backgroundColor: "#1976d2",
                  borderRadius: 2,
                  fontWeight: 600,
                  "&:hover": { backgroundColor: "#125ea5" },
                }}
                onClick={() => openDrawerWithComplaint(complaint)}
              >
                عرض التفاصيل
              </Button>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  mt: 1,
                  backgroundColor: "#FF9800",
                  borderRadius: 2,
                  fontWeight: 600,
                  "&:hover": { backgroundColor: "#E65100" },
                }}
                onClick={() =>
                  handleRequestAdditionalInfo(complaint.id, complaint.userId)
                }
              >
                طلب معلومات إضافية
              </Button>
            </Stack>
          </Box>
        ))}
      </Box>

      {pageCount > 1 && (
        <Stack spacing={2} mt={4} alignItems="center">
          <Pagination
            count={pageCount}
            page={page}
            onChange={(e, val) => setPage(val)}
            color="primary"
          />
        </Stack>
      )}

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {selectedComplaint && (
          <Box sx={{ width: { xs: 300, sm: 400 }, p: 3 }}>
            <Typography variant="h6">
              {selectedComplaint.complaintsType}
            </Typography>
            <Tabs
              value={tabIndex}
              onChange={(e, val) => setTabIndex(val)}
              variant="fullWidth"
              sx={{ my: 1 }}
            >
              <Tab label="معلومات" />
              <Tab label="الصور" />
              <Tab label="PDF" />
              <Tab label="ملاحظات" />
            </Tabs>

            {tabIndex === 0 && (
              <Stack spacing={2} mt={2}>
                <Box sx={{ p: 2, borderRadius: 2, backgroundColor: "#f5f5f5" }}>
                  <Typography
                    fontWeight={600}
                    color="text.secondary"
                    textAlign="right"
                  >
                    الوصف
                  </Typography>
                  <Typography mt={0.5} textAlign="right">
                    {selectedComplaint.description}
                  </Typography>
                </Box>
                <Box sx={{ p: 2, borderRadius: 2, backgroundColor: "#f5f5f5" }}>
                  <Typography
                    fontWeight={600}
                    color="text.secondary"
                    textAlign="right"
                  >
                    الموقع
                  </Typography>
                  <Typography mt={0.5} textAlign="right">
                    {selectedComplaint.location}
                  </Typography>
                </Box>
              </Stack>
            )}

           {tabIndex === 1 && (
  <Stack spacing={2} mt={2}>
    {selectedComplaint.images?.length > 0 ? (
      selectedComplaint.images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          style={{ width: "100%", borderRadius: 8, cursor: "pointer" }}
          onClick={() => {
            setLightboxOpen(true);
            setLightboxIndex(idx);
          }}
        />
      ))
    ) : (
      <Typography>لا توجد صور</Typography>
    )}

   <Button
  variant="contained"
  color="warning"
  onClick={() => setEditImagesOpen(true)}
>
  تعديل الصور
</Button>

  </Stack>
)}


         {tabIndex === 2 && (
  <Stack spacing={2} mt={2}>
    {selectedComplaint.pdfFile ? (
      <iframe
        src={
          selectedComplaint.pdfFile.startsWith("http")
            ? selectedComplaint.pdfFile
            : `https://localhost:44352/${selectedComplaint.pdfFile.replace(/\\/g, "/")}`
        }
        width="100%"
        height={350}
      />
    ) : (
      <Typography>لا يوجد ملف PDF</Typography>
    )}

    <Button
  variant="contained"
  color="warning"
  onClick={() => setEditPdfOpen(true)}
>
  تعديل ملف PDF
</Button>

  </Stack>
)}

            {tabIndex === 3 && (
              <Box sx={{ mt: 2 }}>
                <Typography fontWeight={600} textAlign={"right"}>
                  حالة هذه الشكوى:{" "}
                </Typography>
                <Typography>{selectedComplaint.statusName}</Typography>

                {selectedComplaint.notes?.length > 0 &&
                  selectedComplaint.notes.map((note, idx) => (
                    <Typography key={idx}>- {note}</Typography>
                  ))}

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={async () => {
                    try {
                      await requestEdit(selectedComplaint.id);
                      toast.success(
                        "تم حجز الشكوى بنجاح، اختر الإجراء التالي:"
                      );

                      dispatch({
                        type: "SET_ACTION_MODAL",
                        payload: {
                          open: true,
                          complaintId: selectedComplaint.id,
                        },
                      });
                    } catch (err) {
                      if (err?.response?.status === 409)
                        toast.error(
                          "لا يمكن تعديل هذه الشكوى لأنها محجوزة لموظف آخر."
                        );
                      else toast.error("حدث خطأ أثناء محاولة حجز الشكوى.");
                    }
                  }}
                >
                  حجز الشكوى
                </Button>
              </Box>
            )}
          </Box>
        )}

        {state.modal.type === "status" && (
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 2,
              backgroundColor: "#f5f5f5",
              direction: "rtl",
            }}
          >
            <Typography fontWeight={700} mb={1}>
              تعديل حالة الشكوى
            </Typography>
            <Typography fontSize="0.9rem" color="text.secondary" mb={2}>
              اختر الحالة الجديدة للشكوى من القائمة أدناه:
            </Typography>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>الحالة</InputLabel>
              <Select
                value=""
                onChange={(e) => handleSelectStatus(Number(e.target.value))}
              >
                <MenuItem value={1}>جديدة</MenuItem>
                <MenuItem value={2}>قيد المعالجة</MenuItem>
                <MenuItem value={3}>منجزة</MenuItem>
                <MenuItem value={4}>مرفوضة</MenuItem>
              </Select>
            </FormControl>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() => dispatch({ type: "CLOSE_MODAL" })} // يغلق بعد التحديث
            >
              إغلاق
            </Button>
          </Box>
        )}
        {state.actionModal?.open && (
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
            }}
          >
            <Box
              sx={{
                width: 300,
                p: 3,
                backgroundColor: "#fff",
                borderRadius: 2,
              }}
            >
              <Typography fontWeight={700} mb={2}>
                اختر الإجراء للشكوى
              </Typography>

              <Button
                variant="outlined"
                fullWidth
                sx={{ mb: 1 }}
                onClick={() => {
                  dispatch({ type: "CLOSE_MODAL" });
                  dispatch({
                    type: "OPEN_MODAL",
                    payload: {
                      type: "note",
                      complaintId: state.actionModal.complaintId,
                    },
                  });
                }}
              >
                إضافة ملاحظة
              </Button>

              <Button
                variant="outlined"
                fullWidth
                onClick={() => {
                  dispatch({ type: "CLOSE_MODAL" });
                  dispatch({
                    type: "OPEN_MODAL",
                    payload: {
                      type: "status",
                      complaintId: state.actionModal.complaintId,
                    },
                  });
                }}
              >
                تعديل الحالة
              </Button>

              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 1 }}
                onClick={() =>
                  dispatch({
                    type: "SET_ACTION_MODAL",
                    payload: { open: false },
                  })
                }
              >
                إغلاق
              </Button>
            </Box>
          </Box>
        )}
        {state.modal.type === "note" && (
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 2,
              backgroundColor: "#f5f5f5",
              direction: "rtl",
            }}
          >
            <Typography fontWeight={700} mb={1}>
              إضافة ملاحظة
            </Typography>
            <TextField
              label="الملاحظة"
              multiline
              rows={4}
              fullWidth
              value={state.noteText}
              onChange={(e) =>
                dispatch({ type: "SET_NOTE_TEXT", payload: e.target.value })
              }
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
              onClick={handleAddNote}
            >
              حفظ الملاحظة
            </Button>
            <Button
              variant="outlined"
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => dispatch({ type: "CLOSE_MODAL" })}
            >
              إغلاق
            </Button>
          </Box>
        )}
      </Drawer>
<Drawer
  anchor="right"
  open={editImagesOpen}
  onClose={() => setEditImagesOpen(false)}
>
  <Box sx={{ width: 320, p: 3 }}>
    <Typography fontWeight={700} mb={2}>
      تعديل صور الشكوى
    </Typography>

    {selectedComplaint?.images?.length > 0 ? (
      selectedComplaint.images.map((img, idx) => (
        <Box key={idx} sx={{ mb: 2 }}>
          <img
            src={img}
            style={{ width: "100%", borderRadius: 8 }}
          />
          <Button
            color="error"
            size="small"
            fullWidth
            sx={{ mt: 1 }}
            onClick={() => {
              // لاحقًا: API حذف صورة
              toast.info("حذف الصورة (لاحقًا)");
            }}
          >
            حذف الصورة
          </Button>
        </Box>
      ))
    ) : (
      <Typography>لا توجد صور</Typography>
    )}

    <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
      رفع صور جديدة
     <input
  hidden
  type="file"
  multiple
  accept="image/*"
  onChange={(e) => setNewImages([...e.target.files])}
/>

    </Button>

    <Button
      variant="contained"
      fullWidth
      sx={{ mt: 2 }}
      onClick={async () => {
  if (newImages.length === 0)
    return toast.warning("اختر صور جديدة أولاً");

  try {
    setSavingFiles(true);

    await updateComplaintImages(selectedComplaint.id, newImages);

    toast.success("تم تحديث الصور بنجاح");

    setEditImagesOpen(false);
    setNewImages([]);

    await loadData();
  } catch (err) {
    console.error(err);
    toast.error("فشل تحديث الصور");
  } finally {
    setSavingFiles(false);
  }
}}

    >
      حفظ التعديلات
    </Button>
  </Box>
</Drawer>
<Drawer
  anchor="right"
  open={editPdfOpen}
  onClose={() => setEditPdfOpen(false)}
>
  <Box sx={{ width: 320, p: 3 }}>
    <Typography fontWeight={700} mb={2}>
      تعديل ملف PDF
    </Typography>

    {selectedComplaint?.pdfFile ? (
      <Typography fontSize="0.9rem" mb={1}>
        يوجد ملف مرفوع حاليًا
      </Typography>
    ) : (
      <Typography>لا يوجد ملف حاليًا</Typography>
    )}

    <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
      رفع PDF جديد
     <input
  hidden
  type="file"
  accept="application/pdf"
  onChange={(e) => setNewPdf(e.target.files[0])}
/>

    </Button>

    <Button
      variant="contained"
      fullWidth
      sx={{ mt: 2 }}
      onClick={async () => {
  if (!newPdf) return toast.warning("اختر ملف PDF أولاً");

  try {
    setSavingFiles(true);

    await updateComplaintPdf(selectedComplaint.id, newPdf);

    toast.success("تم تحديث ملف PDF بنجاح");

    setEditPdfOpen(false);
    setNewPdf(null);

    await loadData();
  } catch (err) {
    console.error(err);
    toast.error("فشل تحديث ملف PDF");
  } finally {
    setSavingFiles(false);
  }
}}

    >
      حفظ الملف
    </Button>
  </Box>
</Drawer>

      {lightboxOpen && selectedComplaint && (
        <Lightbox
          mainSrc={selectedComplaint.images[lightboxIndex]}
          nextSrc={
            selectedComplaint.images[
              (lightboxIndex + 1) % selectedComplaint.images.length
            ]
          }
          prevSrc={
            selectedComplaint.images[
              (lightboxIndex + selectedComplaint.images.length - 1) %
                selectedComplaint.images.length
            ]
          }
          onCloseRequest={() => setLightboxOpen(false)}
          onMovePrevRequest={() =>
            setLightboxIndex(
              (lightboxIndex + selectedComplaint.images.length - 1) %
                selectedComplaint.images.length
            )
          }
          onMoveNextRequest={() =>
            setLightboxIndex(
              (lightboxIndex + 1) % selectedComplaint.images.length
            )
          }
        />
      )}
    </Box>
  );
}
