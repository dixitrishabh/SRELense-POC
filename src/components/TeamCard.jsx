import React from "react";
import Gauge from "./Gauge"; // new semi-circle gauge component

const TeamCard = ({ team }) => {
  return (
    <div className="team-row">
      {/* Error Budget */}
      <div className="team-budget">
        <h3>{team.name}</h3>
        <p className="budget-time">{team.budget.split(" ")[0]}</p>
        <p className="budget-minutes">{team.budget.split(" ")[1]}</p>
        <small>Remaining Error Budget</small>
      </div>

      {/* Gauge Section */}
      <div className="team-gauge">
        <Gauge value={team.availability} />
      </div>

      {/* Incidents Table */}
      <div className="team-incidents">
        <h4>{team.name} incidents in last 365 days</h4>
        <table>
          <thead>
            <tr>
              <th>Severity</th>
              <th>Frequency</th>
            </tr>
          </thead>
          <tbody>
            {team.incidents.map((row, index) => (
              <tr key={index}>
                <td>{row.severity}</td>
                <td>{row.frequency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamCard;




