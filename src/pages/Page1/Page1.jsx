// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import TeamCard from "../../components/TeamCard";
// import "./Page1.css";

// const Page1 = () => {
//   const [teams, setTeams] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchTeams = async () => {
//       try {
//         const response = await axios.get("http://52.90.253.213:8080/teams");
//         setTeams(response.data.teams); //  API response
//         setLoading(false);
//       } catch (err) {
//         console.error("Error fetching teams:", err);
//         setError("Failed to load team data");
//         setLoading(false);
//       }
//     };

//     fetchTeams();
//   }, []);

//   return (
//     <div className="container">
//       <header className="header">
//         All Teams Error Budget <span className="subtitle">( Last 30 day )</span>
//       </header>

//       {loading && <p style={{ textAlign: "center" , color: "white"}}>Loading data...</p>}
//       {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

//       <div className="teams-container">
//         {teams.map((team) => (
//           <TeamCard key={team.name} team={team} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Page1;


// ------with JSON data--------

import React, { useState } from "react";
import data from "../../data/data.json";
import TeamCard from "../../components/TeamCard";
import "./Page1.css";

const Page1 = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; //  show 3 team rows per page

  // Pagination logic
  const totalPages = Math.ceil(data.teams.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const selectedTeams = data.teams.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container">
      <header className="header">
        All Teams Error Budget <span className="subtitle">( Last 30 day )</span>
      </header>

      <div className="teams-container">
        {selectedTeams.map((team) => (
          <TeamCard key={team.name} team={team} />
        ))}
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
    </div>
  );
};

export default Page1;

