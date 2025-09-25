import React from "react";
import GaugeComponent from "react-gauge-component";

const Gauge2 = ({ value = 50 }) => {
  return (
    <div style={{ width: "60%", margin: "0 auto" }}>
      <GaugeComponent
        value={value}
        type="radial"   // Semi-circle radial gauge
        arc={{
          width: 0.2,
          padding: 0.005,
          cornerRadius: 1,
          subArcs: [
            { limit: 20, color: "#5BE12C" },   // Green
            { limit: 40, color: "#F5CD19" },   // Yellow
            { limit: 70, color: "#F58B19" },   // Orange
            { limit: 100, color: "#EA4228" }   // Red
          ]
        }}
        pointer={{ type: "needle", color: "#000" }}
        labels={{
          valueLabel: {
            formatTextValue: (val) => `${val.toFixed(2)}%`,
            style: { fontSize: "22px", fill: "#000" }
          },
          tickLabels: {
            type: "inner",
            ticks: [
              { value: 0 },
              { value: 20 },
              { value: 40 },
              { value: 60 },
              { value: 80 },
              { value: 100 }
            ]
          }
        }}
        style={{ width: "100%", height: "250px" }}
      />
    </div>
  );
};

export default Gauge2;
