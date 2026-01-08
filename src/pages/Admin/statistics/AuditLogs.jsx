import { useQuery } from "@tanstack/react-query";
import { useSystemService } from "../../../services/systemService";

const AuditLogsPage = () => {
  const { fetchAuditLogs } = useSystemService();

  const { data: auditLogs, isLoading } = useQuery({
    queryKey: ["auditLogs"],
    queryFn: fetchAuditLogs,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "20px" }}>Audit Logs</h2>

      <div style={{ overflowX: "auto" }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          minWidth: "800px",
        }}>
          <thead>
            <tr style={{ backgroundColor: "#4f46e5", color: "#fff", textAlign: "left" }}>
              <th style={thStyle}>User</th>
              <th style={thStyle}>Action</th>
              <th style={thStyle}>Controller</th>
              <th style={thStyle}>Time</th>
              <th style={thStyle}>Execution (ms)</th>
              <th style={thStyle}>IP</th>
            </tr>
          </thead>
          <tbody>
            {(auditLogs ?? []).map((log, idx) => (
              <tr
                key={log.id}
                style={{
                  backgroundColor: idx % 2 === 0 ? "#f3f4f6" : "#fff",
                  transition: "background-color 0.3s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e0e7ff")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "#f3f4f6" : "#fff")
                }
              >
                <td style={tdStyle}>{log.userName}</td>
                <td style={tdStyle}>{log.action}</td>
                <td style={tdStyle}>{log.controller}</td>
                <td style={tdStyle}>{new Date(log.timestamp).toLocaleString()}</td>
                <td style={tdStyle}>{log.executionTimeMs}</td>
                <td style={tdStyle}>{log.ipAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = {
  padding: "12px 15px",
  fontWeight: "600",
  fontSize: "16px",
};

const tdStyle = {
  padding: "12px 15px",
  fontSize: "15px",
  color: "#111827",
};

export default AuditLogsPage;
