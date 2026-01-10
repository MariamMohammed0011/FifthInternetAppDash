import { DrawerHeader, Drawer } from "./DrawerStyles";
import { Avatar, Divider, List, IconButton, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useAuth } from "../../context/AuthContext";
import { sidebarAdmin, sidebarEmployee } from "./sidebar-items.js";
import { useTheme } from "@mui/material/styles";
import SideBaraItem from "./SideBaraItem.jsx";

export default function Sidebar({ open, toggle }) {
  const theme = useTheme();
  const { role, user } = useAuth();

  const ROLE_INFO = {
    Admin: {
      label: "Admin",
      avatar: "/imagesForComplaints/admin-profile.png",
      color: "info",
    },
    GovernmentEmployee: {
      label: "Government Employee",
      avatar: "/imagesForComplaints/employee-profile.png",
      color: "success",
    },
  };

  const roleInfo = ROLE_INFO[role] || ROLE_INFO.GovernmentEmployee;
  const activeSidebar = role === "Admin" ? sidebarAdmin : sidebarEmployee;

  return (
    <Drawer variant="permanent" open={open}>
      <DrawerHeader>
        <IconButton onClick={toggle}>
          {open ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </DrawerHeader>

      <Divider />

      
      <Avatar
        src={roleInfo.avatar}
        sx={{
          mx: "auto",
          width: open ? 80 : 40,
          height: open ? 80 : 40,
          my: 1,
          transition: "0.2s",
          border: `2px solid ${theme.palette[roleInfo.color].main}`,
        }}
      />

      
      <Typography
        align="center"
        sx={{
          opacity: open ? 1 : 0,
          transition: "0.2s",
          fontWeight: 600,
        }}
      >
        {user?.name || "User"}
      </Typography>

      {/* 🔹 الدور */}
      <Typography
        align="center"
        sx={{
          opacity: open ? 1 : 0,
          transition: "0.2s",
          color: theme.palette[roleInfo.color].main,
          fontSize: "0.85rem",
        }}
      >
        {roleInfo.label}
      </Typography>

      <Divider />

      {activeSidebar.map((section) => (
        <List key={section.id}>
          {section.items.map((item) => (
            <SideBaraItem key={item.path} item={item} open={open} />
          ))}
          <Divider />
        </List>
      ))}
    </Drawer>
  );
}
