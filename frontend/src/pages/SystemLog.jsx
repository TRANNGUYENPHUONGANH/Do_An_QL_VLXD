import { useEffect, useState } from "react";
import axios from "axios";

function SystemLog() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    const res = await axios.get("http://localhost:5000/api/logs");
    setLogs(res.data);
  };

  return (
    <div>
      <h2>Nhật ký hệ thống</h2>
      <table border="1">
        <thead>
          <tr>
            <th>User</th>
            <th>Hành động</th>
            <th>Đối tượng</th>
            <th>Mô tả</th>
            <th>Thời gian</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{log.user}</td>
              <td>{log.action}</td>
              <td>{log.target}</td>
              <td>{log.description}</td>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SystemLog;
