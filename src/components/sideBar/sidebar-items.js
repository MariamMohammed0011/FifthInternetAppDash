import {
  HomeOutlined,
  PeopleOutlineOutlined,
  ContactsOutlined,
  ReceiptOutlined,
  AddchartOutlined,
  DnsOutlined,
  CloudSyncOutlined,
  SettingsOutlined,
  AccountCircleOutlined,
  LogoutOutlined,
  ChatOutlined,
  BarChartOutlined,
  TaskAltOutlined,
  HistoryOutlined ,
  NotificationsOutlined
} from "@mui/icons-material";

export const sidebarAdmin  = [
  {
    id: "main",
    items: [
      { text: "Dashboard", icon: HomeOutlined, path: "/" },
      { text: "Manage Employees", icon: PeopleOutlineOutlined, path: "/employees" },
      { text: "Government Entities", icon: ContactsOutlined, path: "/dep" },
      { text: "All Complaints", icon: ReceiptOutlined, path: "/comp" },
    ],
  },
  {
    id: "system",
    items: [
      { text: "Statistics & Reports", icon: AddchartOutlined, path: "/form" },
      { text: "Sys Logs / Tracing", icon: DnsOutlined, path: "/calender" },
      { text: "Backup & Restore", icon: CloudSyncOutlined, path: "/faq" },
    ],
  },
  {
    id: "profile",
    items: [
      { text: "Settings", icon: SettingsOutlined, path: "/settings" },
      { text: "Profile", icon: AccountCircleOutlined, path: "/profile" },
        { text: "Logout", icon: LogoutOutlined, path: "/profile" },
    ],
  },
];
export const sidebarEmployee = [
  {
    id: "main",
    items: [
      { text: "Dashboard", icon: HomeOutlined, path: "/" },
      { text: "Assigned Complaints", icon: ReceiptOutlined, path: "/assigned" },
      { text: "Tasks", icon: TaskAltOutlined, path: "/tasks" },
      { text: "Complaint History", icon: HistoryOutlined, path: "/history" },
    ],
  },
  {
    id: "tools",
    items: [
      { text: "Notifications", icon: NotificationsOutlined, path: "/notifications" },
      { text: "Messages", icon: ChatOutlined, path: "/messages" },
      { text: "Reports", icon: BarChartOutlined, path: "/reports" },
    ],
  },
  {
    id: "profile",
    items: [
      { text: "Profile", icon: AccountCircleOutlined, path: "/profile" },
      { text: "Logout", icon: LogoutOutlined, path: "/logout" },
    ],
  },
];

