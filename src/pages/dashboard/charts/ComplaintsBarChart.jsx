import { useQuery } from "@tanstack/react-query";
import { Bar } from "react-chartjs-2";
import { useComplaintsService } from "../../../services/complaintsService";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
const ComplaintsBarChart = () => {
  const { fetchComplaintStats } = useComplaintsService();
  const { data, isLoading } = useQuery({
    queryKey: ["complaintStats"],
    queryFn: fetchComplaintStats,
  });

  if (isLoading) return <p>Loading...</p>;
  const stats = data.data;

  const chartData = {
    labels: ["جديدة", "قيد المعالجة", "مكتملة", "مرفوضة"],
    datasets: [
      {
        label: "عدد الشكاوى",
        data: [
          stats.newComplaints,
          stats.underProcess,
          stats.completed,
          stats.rejected,
        ],
        backgroundColor: ["#3b82f6", "#facc15", "#22c55e", "#ef4444"],
        borderRadius: 5,
        barPercentage: 0.5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: "top" },
      tooltip: { enabled: true },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
      x: { ticks: { font: { size: 14 } } },
    },
  };

  return (
    <div style={{ maxWidth: "700px", height: "350px", margin: "40px auto" }}>
      <Bar data={chartData} options={options} />
    </div>
  );
};


export default ComplaintsBarChart; // ✅ لازم يكون هنا default export
