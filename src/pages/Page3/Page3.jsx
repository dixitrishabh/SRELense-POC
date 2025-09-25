import React, { useState } from "react";
import "./Page3.css";
import data from "../../data/data3.json";
import Gauge2 from "../../components/Gauge2";

const Page3 = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;// Show 8 gauges per page

  // Format subtitle dates
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "2-digit",
    });
  };

  const dateRange =
    fromDate && toDate ? `( ${formatDate(fromDate)} to ${formatDate(toDate)} )` : "";

  // Get average value of history in date range code -------------
  const getFilteredValue = (history) => {
    if (!fromDate || !toDate) return history[history.length - 1].value; // latest if no filter

    const from = new Date(fromDate);
    const to = new Date(toDate);

    const filtered = history.filter((h) => {
      const d = new Date(h.date);
      return d >= from && d <= to;
    });

    if (filtered.length === 0) return history[history.length - 1].value;

    const avg = filtered.reduce((sum, h) => sum + h.value, 0) / filtered.length;
    return avg;
  };

  // Pagination logic below ------------
  const totalPages = Math.ceil(data.gauges.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const selectedGauges = data.gauges.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container">
      {/* Header */}
      <header className="header">Availability by Duration</header>

      {/* Filters */}
      <div className="filters">
        <input
          type="date"
          value={fromDate}
          onChange={(e) => {
            setFromDate(e.target.value);
            if (toDate && new Date(toDate) < new Date(e.target.value)) {
              setToDate("");
            }
          }}
        />
        <input
          type="date"
          value={toDate}
          min={fromDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>

      {/* Gauges (with pagination) */}
      <div className="gauge-grid">
        {selectedGauges.map((gauge, idx) => {
          const value = getFilteredValue(gauge.history);
          return (
            <div key={idx} className="gauge-card">
              <h4>
                <u>{gauge.title}</u>
              </h4>
              <Gauge2 value={value} />
            </div>
          );
        })}
      </div>

      {/* Pagination Controls */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>

      {/* Date range info */}
      {dateRange && (
        <div className="date-display">
          Showing data for <b>{dateRange}</b>
        </div>
      )}
    </div>
  );
};

export default Page3;

