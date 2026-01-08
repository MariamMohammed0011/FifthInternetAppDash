import { useQuery } from "@tanstack/react-query";
import ComplaintsBarChart from "./charts/ComplaintsBarChart";
import { useComplaintsService } from "../../services/complaintsService";

const Dashboard = () => {
  const { fetchUserStats } = useComplaintsService();

  const { data: userStats, isLoading: loadingUsers } = useQuery({
    queryKey: ["userStats"],
    queryFn: fetchUserStats,
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>لوحة التحكم</h2>

      {/* ===== Cards للإحصاءات ===== */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
        <div style={{
          flex: "1 1 200px",
          padding: "20px",
          borderRadius: "10px",
          background: "#3b82f6",
          color: "#fff",
          textAlign: "center",
        }}>
          <h3>عدد المواطنين</h3>
         <p style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>
  {loadingUsers ? "..." : userStats?.totalCitizens ?? 0}
</p>






        </div>

        <div style={{
          flex: "1 1 200px",
          padding: "20px",
          borderRadius: "10px",
          background: "#10b981",
          color: "#fff",
          textAlign: "center",
        }}>
          <h3>عدد الموظفين</h3>
 
<p style={{ fontSize: "32px", fontWeight: "bold", margin: 0 }}>
  {loadingUsers ? "..." : userStats?.totalEmployees ?? 0}
</p>
        </div>
      </div>

      {/* ===== Bar Chart للشكاوي ===== */}
      <div style={{ marginTop: "40px" }}>
        <ComplaintsBarChart />
      </div>
    </div>
  );
};

export default Dashboard;
