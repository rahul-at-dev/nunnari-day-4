import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard({ setIsLoggedIn }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/api/dashboard", // ✅ updated URL
        {
          headers: {
            Authorization: "Bearer " + token
          }
        }
      );

      setMessage(res.data.message);

    } catch (err) {
      alert("Unauthorized. Please login again.");
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Dashboard</h2>
      <p>{message}</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;