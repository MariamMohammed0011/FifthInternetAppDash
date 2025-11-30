import { useState, useEffect } from "react";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  CircularProgress,
} from "@mui/material";
import Header from "../../../components/Header.jsx";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// 👇 استيراد الـ Service بدل Context
import { fetchGovernmentEntities } from "../../../services/GovernmentService.jsx";
import { validateEmployee } from "./validation";
import ReusableTextField from "./ReusableTextField";
import ReusableAlert from "./ReusableAlert";

export default function AddEmpl() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    departmentId: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [governmentEntities, setGovernmentEntities] = useState([]);
  const [loadingEntities, setLoadingEntities] = useState(true);

  // 📌 تحميل الجهات الحكومية من الـ Service
  useEffect(() => {
    const loadEntities = async () => {
      try {
        setLoadingEntities(true);
        const data = await fetchGovernmentEntities();
        setGovernmentEntities(data);
      } catch (err) {
        console.log("Error loading governments:", err);
      } finally {
        setLoadingEntities(false);
      }
    };

    loadEntities();
  }, []);

  // 📌 حفظ الموظف
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateEmployee(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const token = localStorage.getItem("token");

      const submissionData = new FormData();
      submissionData.append("FullName", formData.fullName);
      submissionData.append("Email", formData.email);
      submissionData.append("Password", formData.password);
      submissionData.append("Department_id", formData.departmentId);

      await axios.post(
        "https://localhost:44352/api/Auth/admin/create-employee",
        submissionData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccessMessage("Employee added successfully!");
      setErrorMessage("");

      navigate("/employees");
    } catch (err) {
      setErrorMessage(err.response?.data?.message || "Error adding employee");
      setSuccessMessage("");
    }
  };

  return (
    <Box sx={{ width: "90%", mx: "auto", mt: 3 }}>
      <Header
        title="Add New Employee"
        subTitle="Create and register a new employee"
      />

      <Paper sx={{ p: 4 }} elevation={3}>
        <ReusableAlert message={successMessage} severity="success" />
        <ReusableAlert message={errorMessage} severity="error" />

        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            {/* ↙️ الحقول */}
            <ReusableTextField
              label="Employee Name"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              error={errors.fullName}
              helperText={errors.fullName}
            />

            <ReusableTextField
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              error={errors.email}
              helperText={errors.email}
            />

            <ReusableTextField
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              error={errors.password}
              helperText={errors.password}
            />

            {/* القائمة المنسدلة للجهات الحكومية */}
            {loadingEntities ? (
              <Box textAlign="center">
                <CircularProgress size={25} />
              </Box>
            ) : (
              <ReusableTextField
                select
                label="Government Entity"
                value={formData.departmentId}
                onChange={(e) =>
                  setFormData({ ...formData, departmentId: e.target.value })
                }
                error={errors.departmentId}
                helperText={errors.departmentId}
              >
                {governmentEntities.map((gov) => (
                  <MenuItem key={gov.id} value={gov.id}>
                    {gov.agencyName}
                  </MenuItem>
                ))}
              </ReusableTextField>
            )}

            {/* الأزرار */}
            <Stack direction="row" justifyContent="flex-end" spacing={2} mt={3}>
              <Button variant="outlined" onClick={() => navigate("/employees")}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary">
                Save Employee
              </Button>
            </Stack>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
