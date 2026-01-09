// import {
//   Box,
//   Button,
//   Grid,
//   Typography,
//   IconButton,
//   Avatar,
//   CircularProgress,
//   Tooltip,
// } from "@mui/material";

// import AddIcon from "@mui/icons-material/Add";
// import HomeWorkIcon from "@mui/icons-material/HomeWork";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import FolderDeleteOutlinedIcon from '@mui/icons-material/FolderDeleteOutlined';
// import Header from "../../components/Header.jsx";
// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import AddGovernment from "./AddGovernment";

// import { useQuery } from "@tanstack/react-query";
// import { fetchGovernmentEntities } from "../../services/GovernmentService.jsx";
// import { useAxios } from "../../hooks/useAxios";

// export default function DepartmentList() {
//   const navigate = useNavigate();
//   const [openAdd, setOpenAdd] = useState(false);

// const axios = useAxios();
// const {
//   data: governmentEntities = [],
//   isLoading: loadingEntities,
//   refetch: fetchEntities,
// } = useQuery({
//   queryKey: ["governmentEntities"],
//   queryFn: () => fetchGovernmentEntities(axios),
// });

//   return (
//     <Box sx={{ width: "95%", mx: "auto", mt: 2 }}>
//       <Header title="الجهات الحكومية" subTitle="إدارة بيانات الوزارات والهيئات" />

//       <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => setOpenAdd(true)}
//           sx={{
//             px: 4,
//             py: 1.5,
//             fontWeight: "bold",
//             bgcolor: "#1a73e8",
//             "&:hover": { bgcolor: "#0b5fc0" },
//           }}
//         >
//           إضافة جهة
//         </Button>
//       </Box>

//       <AddGovernment 
//         open={openAdd} 
//         onClose={() => setOpenAdd(false)} 
//         onAdded={fetchEntities}
//       />

//       {loadingEntities && (
//         <Box sx={{ textAlign: "center", mt: 5 }}>
//           <CircularProgress size={45} />
//         </Box>
//       )}

//       {!loadingEntities && governmentEntities.length === 0 && (
//         <Typography textAlign="center" color="gray" mt={4}>
//           لا توجد جهات مسجلة حالياً
//         </Typography>
//       )}

//       <Grid container spacing={3}>
//         {governmentEntities.map((item) => (
//           <Box
//             key={item.id}
//             sx={{
//               width: "100%",
//               bgcolor: "#fff",
//               borderRadius: 2,
//               boxShadow: 1,
//               mb: 2,
//               p: 2,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "space-between",
//               borderLeft: "6px solid #1a73e8",
//               transition: "0.25s",
//               "&:hover": { boxShadow: 3, bgcolor: "#f7faff" },
//             }}
//           >
//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <Avatar sx={{ bgcolor: "#1a73e8", width: 46, height: 46 }}>
//                 <HomeWorkIcon />
//               </Avatar>

//               <Box>
//                 <Typography variant="h6" sx={{ fontWeight: "bold", color: "#1a1a1a" }}>
//                   {item.agencyName}
//                 </Typography>

//                 <Typography variant="body2" sx={{ color: "gray" }}>
//                   جهة حكومية • وزارة / هيئة
//                 </Typography>

//                 <Typography variant="body2" sx={{ color: "#444", mt: 0.5 }}>
//                   عدد الشكاوى:{" "}
//                   <span style={{ fontWeight: "bold" }}>
//                     {Array.isArray(item.complaints) ? item.complaints.length : 0}
//                   </span>
//                 </Typography>
//               </Box>
//             </Box>

//             <Box sx={{ display: "flex", gap: 1 }}>
//               <Tooltip title="عرض التفاصيل">
//                 <IconButton
//                   onClick={() => navigate(`/governments/view/${item.id}`)}
//                   sx={{ color: "#1a73e8" }}
//                 >
//                   <VisibilityIcon />
//                 </IconButton>
//               </Tooltip>

//               <Tooltip title="تعديل الجهة">
//                 <IconButton
//                   onClick={() => navigate(`/governments/edit/${item.id}`)}
//                   sx={{ color: "#bbb" }}
//                 >
//                   <EditIcon />
//                 </IconButton>
//               </Tooltip>

//               <Tooltip title="حذف">
//                 <IconButton
//                   onClick={() => console.log("delete", item.id)}
//                   sx={{ color: "#d32f2b" }}
//                 >
//                   <FolderDeleteOutlinedIcon />
//                 </IconButton>
//               </Tooltip>
//             </Box>
//           </Box>
//         ))}
//       </Grid>
//     </Box>
//   );
// }
import {
  Box,
  Button,
  Grid,
  Typography,
  IconButton,
  Avatar,
  CircularProgress,
  Tooltip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import FolderDeleteOutlinedIcon from "@mui/icons-material/FolderDeleteOutlined";

import Header from "../../components/Header.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AddGovernment from "./AddGovernment";

import { useQuery } from "@tanstack/react-query";
import { useGovernmentService } from "../../services/GovernmentService.js";
import { useAxios } from "../../hooks/useAxios";

export default function DepartmentList() {
  const navigate = useNavigate();
  const { addGovernmentEntity, fetchGovernmentEntities } = useGovernmentService();

  const [openAdd, setOpenAdd] = useState(false);

  const axios = useAxios();
 
  // جلب الجهات الحكومية
  const {
    data: governmentEntities = [],
    isLoading: loadingEntities,
    refetch: fetchEntities,
  } = useQuery({
    queryKey: ["governmentEntities"],
    queryFn: () => fetchGovernmentEntities(axios),
  });

  return (
    <Box sx={{ width: "95%", mx: "auto", mt: 2 }}>
      <Header title="الجهات الحكومية" subTitle="إدارة بيانات الوزارات والهيئات" />

      {/* زر إضافة جهة */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenAdd(true)}
          sx={{
            px: 4,
            py: 1.5,
            fontWeight: "bold",
            bgcolor: "#1a73e8",
            "&:hover": { bgcolor: "#0b5fc0" },
            mt: "30px", // المسافة أعلى الزر
          }}
        >
          إضافة جهة
        </Button>
      </Box>

      {/* نافذة إضافة جهة */}
      <AddGovernment
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onAdded={fetchEntities}
      />

      {/* التحميل */}
      {loadingEntities && (
        <Box sx={{ textAlign: "center", mt: 5 }}>
          <CircularProgress size={45} />
        </Box>
      )}

      {/* لا توجد جهات */}
      {!loadingEntities && governmentEntities.length === 0 && (
        <Typography textAlign="center" color="gray" mt={4}>
          لا توجد جهات مسجلة حالياً
        </Typography>
      )}

      {/* عرض الجهات */}
      <Grid container spacing={3}>
        {governmentEntities.map((item) => (
          <Box
            key={item.id}
            sx={{
              width: "100%",
              bgcolor: "#fff",
              borderRadius: 2,
              boxShadow: 1,
              mb: 2,
              p: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderLeft: "6px solid #1a73e8",
              transition: "0.25s",
              "&:hover": { boxShadow: 3, bgcolor: "#f7faff" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar sx={{ bgcolor: "#1a73e8", width: 46, height: 46 }}>
                <HomeWorkIcon />
              </Avatar>

              <Box>
                <Typography variant="h6" sx={{ fontWeight: "bold", color: "#1a1a1a" }}>
                  {item.agencyName}
                </Typography>

                <Typography variant="body2" sx={{ color: "gray" }}>
                  جهة حكومية • وزارة / هيئة
                </Typography>

                <Typography variant="body2" sx={{ color: "#444", mt: 0.5 }}>
                  عدد الشكاوى:{" "}
                  <span style={{ fontWeight: "bold" }}>
                    {Array.isArray(item.complaints) ? item.complaints.length : 0}
                  </span>
                </Typography>
              </Box>
            </Box>

            {/* الأيقونات */}
            <Box sx={{ display: "flex", gap: 1 }}>
              <Tooltip title="عرض التفاصيل">
                <IconButton
                  onClick={() => navigate(`/governments/view/${item.id}`)}
                  sx={{ color: "#1a73e8" }}
                >
                  <VisibilityIcon />
                </IconButton>
              </Tooltip>

              <Tooltip title="تعديل الجهة">
                <IconButton
                  onClick={() => navigate(`/governments/edit/${item.id}`)}
                  sx={{ color: "#bbb" }}
                >
                  <EditIcon />
                </IconButton>
              </Tooltip>

              <Tooltip title="حذف">
                <IconButton
                  onClick={() => console.log("delete", item.id)}
                  sx={{ color: "#d32f2b" }}
                >
                  <FolderDeleteOutlinedIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        ))}
      </Grid>
    </Box>
  );
}
