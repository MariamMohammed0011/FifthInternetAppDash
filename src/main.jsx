import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import Login from "./Auth/Login.jsx";
import Team from "./pages/employees/Team.jsx";
import AddEmpl from "./pages/employees/addEmployee/AddEmpl.jsx";
import DetailsEmployee from "./pages/employees/DetailsEmployee.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import ProtectedRoute from "./Auth/ProtectedRoute.jsx";
import Department from "./pages/departments/Department.jsx";
import Testingg from "./pages/testingg/Testingg.jsx";

import { AuthProvider } from "./context/AuthContext.jsx"; 
import Complaints from "./pages/complaints/Complaints.jsx";
import ComplaintDetails from "./pages/complaints/ComplaintDetails.jsx";

// 🟦 React Query
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import AssignedComplaints from "./pages/employees/AssignedComplaints.jsx";

const queryClient = new QueryClient();

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/login" element={<Login />} />
      <Route path="/employee-dashboard" element={<Testingg />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="employees" element={<Team />} />
        <Route path="employees/add" element={<AddEmpl />} />
        <Route path="employees/:id" element={<DetailsEmployee />} />
        <Route path="dep" element={<Department />} />
        <Route path="comp" element={<Complaints />} />
        <Route path="comp/:id" element={<ComplaintDetails />} />
          <Route path="assigned" element={<AssignedComplaints />} />
      </Route>
    </>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
