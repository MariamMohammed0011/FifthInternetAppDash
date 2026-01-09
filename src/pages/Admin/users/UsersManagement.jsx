import { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import {
  Box,
  Button,
  Typography,
  TextField,
  MenuItem,
  Stack,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";

import Header from "../../../components/Header";
import EditUserDialog from "./EditUserDialog";
import { useUsersAdminService } from "../../../services/usersAdminService";

const UsersManagement = () => {
  const theme = useTheme();
  const { fetchAllUsers, deleteUser } = useUsersAdminService();

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const loadUsers = async () => {
    const data = await fetchAllUsers();
    setUsers(data || []);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف المستخدم؟")) return;
    await deleteUser(id);
    loadUsers();
  };

  const filteredUsers = users.filter((u) => {
    const matchSearch =
      u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());

    const matchRole = roleFilter === "All" ? true : u.role === roleFilter;

    return matchSearch && matchRole;
  });

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.4,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "fullName",
      headerName: "Name",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "role",
      headerName: "Role",
      flex: 1,
      align: "center",
      headerAlign: "center",
      renderCell: ({ value }) => {
        let bgColor = "#6c757d";
        let Icon = LockOpenOutlinedIcon;
        let label = value;

        if (value === "Admin") {
          bgColor = theme.palette.primary.dark;
          Icon = AdminPanelSettingsOutlinedIcon;
          label = "Admin";
        } else if (value === "Manager") {
          bgColor = theme.palette.secondary.dark;
          Icon = SecurityOutlinedIcon;
          label = "Manager";
        } else if (value === "Citizen") {
          bgColor = "#3da58a";
          Icon = LockOpenOutlinedIcon;
          label = "Citizen";
        }

        return (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center", // ✅ تمركز عمودي
              justifyContent: "center", // ✅ تمركز أفقي
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.8,
                px: 1.5,
                py: 0.5,
                borderRadius: "6px",
                bgcolor: bgColor,
                minWidth: "120px",
                justifyContent: "center",
              }}
            >
              <Icon sx={{ color: "#fff", fontSize: 16 }} />
              <Typography
                sx={{
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {label}
              </Typography>
            </Box>
          </Box>
        );
      },
    },

    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      align: "center",
      headerAlign: "center",
      sortable: false,
      renderCell: ({ row }) => (
        <Box
          sx={{
            height: "100%", // ⭐ مهم
            width: "100%",
            display: "flex",
            alignItems: "center", // ⭐ تمركز عمودي
            justifyContent: "center", // ⭐ تمركز أفقي
          }}
        >
          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setSelectedUser(row)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => handleDelete(row.id)}
            >
              Delete
            </Button>
          </Stack>
        </Box>
      ),
    },
  ];

  return (
    <Box sx={{ width: "100%", mx: "auto", mt: 2, justifyContent: "center" }}>
      <Header
        title="Manage Users"
        subTitle="View, edit and delete system users"
      />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <TextField
          label="Search user..."
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 260 }}
        />

        <TextField
          select
          label="Filter by Role"
          size="small"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          sx={{ width: 200 }}
        >
          {["All", "Citizen", "GovernmentEmployee"].map((role) => (
            <MenuItem key={role} value={role}>
              {role}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <DataGrid
        rows={filteredUsers}
        columns={columns}
        autoHeight
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
        sx={{
          borderRadius: 2,
        }}
      />

      {selectedUser && (
        <EditUserDialog
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onSaved={loadUsers}
        />
      )}
    </Box>
  );
};

export default UsersManagement;
