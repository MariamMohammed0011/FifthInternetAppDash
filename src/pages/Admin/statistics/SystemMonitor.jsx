import { useQuery } from "@tanstack/react-query";
import { useSystemService } from "../../../services/systemService";

const SystemMonitorPage = () => {
  const { fetchSystemMonitor } = useSystemService();
  const { data, isLoading } = useQuery({
    queryKey: ["systemMonitor"],
    queryFn: fetchSystemMonitor,
  });

  if (isLoading) return <p>Loading...</p>;

  const perf = data?.performance ?? {};

  // 💎 ألوان مختلفة لكل كارت
  const colors = [
    { bg: "linear-gradient(135deg, #667eea, #764ba2)", text: "#fff" },
    { bg: "linear-gradient(135deg, #f6d365, #fda085)", text: "#333" },
    { bg: "linear-gradient(135deg, #43e97b, #38f9d7)", text: "#fff" },
    { bg: "linear-gradient(135deg, #ff6a88, #ff99ac)", text: "#fff" },
    { bg: "linear-gradient(135deg, #ffa69e, #861657)", text: "#fff" },
  ];

  const stats = [
    { title: "Total Complaints", value: perf.totalComplaints },
    { title: "Pending Complaints", value: perf.pendingComplaints },
    { title: "Completion Rate", value: `${perf.completionRate}%` },
    { title: "Avg Processing Time", value: `${perf.averageProcessingTimeDays} days` },
    { title: "Memory Usage", value: `${(perf.systemMemoryUsageBytes / 1024 / 1024).toFixed(2)} MB` },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "20px" }}>System Monitor</h2>

      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
      }}>
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{
              flex: "1 1 220px",
              padding: "25px",
              borderRadius: "15px",
              color: colors[index % colors.length].text,
              background: colors[index % colors.length].bg,
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.3s",
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-5px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3 style={{ fontSize: "18px", marginBottom: "10px", fontWeight: "600" }}>{stat.title}</h3>
            <p style={{ fontSize: "32px", fontWeight: "700", margin: 0 }}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemMonitorPage;
