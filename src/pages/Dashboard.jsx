import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div>
      <Navbar />

      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Welcome to Medical Report Manager</h2>
        <p>Manage and view your medical reports easily.</p>
      </div>
    </div>
  );
}

export default Dashboard;