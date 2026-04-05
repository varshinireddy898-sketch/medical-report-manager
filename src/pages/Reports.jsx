import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Reports() {
  const [file, setFile] = useState(null);
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [reports, setReports] = useState([]);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");

  // ✅ Fetch reports from backend
  useEffect(() => {
    fetch("http://localhost:5000/reports")
      .then((res) => res.json())
      .then((data) => setReports(data));
  }, []);

  // ✅ Upload to backend
  const handleUpload = async () => {
    if (!file || !type || !date) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    formData.append("date", date);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setReports([...reports, data.report]);

    // reset
    setFile(null);
    setType("");
    setDate("");
  };

  // ✅ UPDATED: real delete from backend
  const handleDelete = async (name) => {
    await fetch(`http://localhost:5000/delete/${name}`, {
      method: "DELETE",
    });

    setReports(reports.filter((r) => r.name !== name));
  };

  // 🔍 Filter logic
  const filteredReports = reports.filter((report) => {
    return (
      report.name?.toLowerCase().includes(search.toLowerCase()) &&
      (filterType === "" || report.type === filterType)
    );
  });

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2 style={{ textAlign: "center" }}>Medical Reports</h2>

        {/* Upload Section */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <br /><br />

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Select Report Type</option>
            <option value="X-Ray">X-Ray</option>
            <option value="Blood Test">Blood Test</option>
            <option value="MRI">MRI</option>
          </select>

          <br /><br />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <br /><br />

          <button onClick={handleUpload}>Upload</button>
        </div>

        {/* Search + Filter */}
        <div style={{ marginBottom: "20px", textAlign: "center" }}>
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option value="">All Types</option>
            <option value="X-Ray">X-Ray</option>
            <option value="Blood Test">Blood Test</option>
            <option value="MRI">MRI</option>
          </select>
        </div>

        <h3>Uploaded Reports</h3>

        {filteredReports.length === 0 && <p>No reports found</p>}

        <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
          {filteredReports.map((report, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                width: "220px",
                borderRadius: "12px",
                backgroundColor: "#f9fafb",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <p><strong>{report.name}</strong></p>
              <p>Type: {report.type}</p>
              <p>Date: {report.date}</p>

              <a href={report.url} target="_blank" rel="noreferrer">
                View
              </a>

              <br /><br />

              {/* ✅ UPDATED BUTTON */}
              <button onClick={() => handleDelete(report.name)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Reports;