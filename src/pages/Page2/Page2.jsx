import React, { useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import "./Page2.css";
import data from "../../data/data2.json";

const Page2 = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("");

  // Filtered data
  const filteredTeams = data.teams.filter((team) =>
    selectedTeam ? team.name === selectedTeam : true
  );

  // Format date like "Apr 4, 24"
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "2-digit"
    });
  };

  const dateRange =
    fromDate && toDate
      ? `( ${formatDate(fromDate)} to ${formatDate(toDate)} )`
      : "";

  // Validation: Prevent ToDate < FromDate
  const handleToDateChange = (e) => {
    const newToDate = e.target.value;
    if (fromDate && new Date(newToDate) < new Date(fromDate)) {
      alert("⚠️ To Date cannot be earlier than From Date");
      return;
    }
    setToDate(newToDate);
  };

  return (
    <div className="container">
      <header className="header">MTTR by Duration</header>

      {/* Filters */}
      <div className="filters">
        <input
          type="date"
          value={fromDate}
          onChange={(e) => {
            setFromDate(e.target.value);
            // Reset toDate if it's before new fromDate
            if (toDate && new Date(toDate) < new Date(e.target.value)) {
              setToDate("");
            }
          }}
        />
        <input
          type="date"
          value={toDate}
          min={fromDate} // This enforces at HTML level
          onChange={handleToDateChange}
        />
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
        >
          <option value="">Select Team</option>
          {data.teams.map((t) => (
            <option key={t.name} value={t.name}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* Top Section (Table + Graph) */}
      <div className="top-section">
        {/* Table */}
        <div className="card">
          <h3>
            MTTR by Team for selected time window <br />
            <span className="subtitle">{dateRange}</span>
          </h3>
          <table>
            <thead>
              <tr>
                <th>Team</th>
                <th>Severity</th>
                <th>Frequency</th>
                <th>Avg MTTR in Min</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map((team, idx) => (
                <tr key={idx}>
                  <td>{team.name}</td>
                  <td>{team.severity}</td>
                  <td>{team.frequency}</td>
                  <td>{team.avgMttr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bar Graph */}
        <div className="card">
          <h3>
            MTTR by Team for selected time window Graph <br />
            <span className="subtitle">{dateRange}</span>
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={filteredTeams} margin={{ top: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="severity" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgMttr" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Table */}
      <div className="card full-width">
        <h3>
          Incidents in selected time window <br />
          <span className="subtitle">{dateRange}</span>
        </h3>
        <table>
          <thead>
            <tr>
              <th>Incident</th>
              <th>Severity</th>
              <th>Duration in Min</th>
              <th>Scope</th>
              <th>Incident short Description</th>
              <th>Incident Start Time</th>
              <th>Applications impacted</th>
            </tr>
          </thead>
          <tbody>
            {data.incidents.map((row, idx) => (
              <tr key={idx}>
                <td>{row.id}</td>
                <td>{row.severity}</td>
                <td>{row.duration}</td>
                <td>{row.scope}</td>
                <td>{row.description}</td>
                <td>{row.startTime}</td>
                <td>{row.app}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Page2;
