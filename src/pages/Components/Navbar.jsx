import Navbar from "../components/Navbar";
function Navbar() {
  return (
    <div style={{ backgroundColor: "#333", padding: "10px", color: "white" }}>
      <a href="/dashboard" style={{ marginRight: "20px", color: "white" }}>
        Dashboard
      </a>
      <a href="/reports" style={{ marginRight: "20px", color: "white" }}>
        Reports
      </a>
      <a href="/" style={{ color: "white" }}>
        Logout
      </a>
    </div>
  );
}

export default Navbar;