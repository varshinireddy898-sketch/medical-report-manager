import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        backgroundColor: "#1e3a8a",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        color: "white",
      }}
    >
      <h3>Medical Report Manager</h3>

      <div>
        <Link to="/dashboard" style={{ color: "white", marginRight: "20px" }}>
          Dashboard
        </Link>

        <Link to="/reports" style={{ color: "white", marginRight: "20px" }}>
          Reports
        </Link>

        <Link to="/" style={{ color: "white" }}>
          Logout
        </Link>
      </div>
    </div>
  );
}

export default Navbar;