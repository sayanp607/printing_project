import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import Graph from "./Graph";
import RiskMatrix from "./Table";

// Sample data set
const dataSets = [
  {
    goodPieces: 4525,
    waste: 135,
    avgSpeed: 45,
    runtimeSeconds: 110 ,
    Breakdntime: 30,
    breakdntype: "QC , PC , Paper",
    breakdownunit: "A, A , E",
    breakdnno: 3,
    oee:0.718254,
    uf:0.19444,
    cc:0.80555,
    time:0.7857,
    tpf:3.021,
    mfp:6.3025,
    cost:4.08,
teep:0.13966,
availability:0.7857143,
Performance:0.9414141,
quality:0.97103,
  }
];


const Dashboard = () => {
  const [currentData, setCurrentData] = useState(dataSets[0]);
  const [pulseData, setPulseData] = useState([]);

  useEffect(() => {
    // Cycle through data every 5 seconds
    const interval = setInterval(() => {
      setCurrentData((prevData) => {
        const currentIndex = dataSets.indexOf(prevData);
        const nextIndex = (currentIndex + 1) % dataSets.length;
        return dataSets[nextIndex];
      });
    }, 5000);

    return () => clearInterval(interval); // Clean up the interval when the component unmounts
  }, []);

  const generatePulse = () => {
    const pulse = [];
    for (let t = 0; t <= 150; t++) {
      let y = 0;
      if (
        (t >= 10 && t <= 30) ||
        (t >= 40 && t <= 90) ||
        (t >= 100 && t <= 140)
      ) {
        y = 1;
      }
      pulse.push({ x: t, y });
    }
    setPulseData(pulse);
  };

  useEffect(() => {
    generatePulse();
  }, []);

  return (
    <>
    <div className="dashboard-container">
  <div className="main-layout">
    <div className="matrix-section">
      <RiskMatrix />
    </div>

    <div className="dashboard-section">
      <h1 className="dashboard-title" style={{ color: "red" }}>
        📊 Machine Dashboard on 30.12.2021:- Shift 1, Job 1
      </h1>

      <div className="input-grid">
        <InputField label="✅Total Good Pieces" value={currentData.goodPieces} />
        <InputField label="❌Total Waste Pieces" value={currentData.waste} />
        <InputField
          label="⚡ Avg Speed"
          value={`${currentData.avgSpeed} pcs/min`}
        />
        <InputField
          label="🕒Total Runtime"
          value={`${currentData.runtimeSeconds} min`}
        />
        <InputField
          label="⌛Total Breakdown Time"
          value={`${currentData.Breakdntime} min`}
        />
        <InputField
          label="✂️Total Breakdown Type"
          value={currentData.breakdntype}
        />
        <InputField
          label="🎰Total Breakdown Unit"
          value={currentData.breakdownunit}
        />
        <InputField 
          label="#️⃣Total Breakdown No:"
          value={currentData.breakdnno}
        />
      </div>
      <div  className="input-grid">

       <InputField label="Avaiablity" value={currentData.availability} />
       <InputField label="Performance" value={currentData.Performance} />
       <InputField label="Quality" value={currentData.quality} />
      </div>
      <div className="input-grid">
        <InputField label="OEE" value={currentData.oee} />
        <InputField label="UF" value={currentData.uf} />
        <InputField
          label="CC"
          value={`${currentData.cc}`}
        />
        <InputField
          label="TEEP"
          value={`${currentData.teep}`}
        />
        <InputField
          label="Productivity (in terms of time)"
          value={`${currentData.time}`}
        />
        <InputField
          label="TPF"
          value={currentData.tpf}
        />
        <InputField
          label="MFP"
          value={currentData.mfp}
        />
        <InputField
          label="Productivity (in terms of cost)"
          value={currentData.cost}
        />
      </div>
    </div>
  </div>

  <Graph />
</div>

    </>
  );
};

const InputField = ({ label, value }) => (
  <div className="input-wrapper">
    <label className="input-label">{label}</label>
    <input type="text" value={value} readOnly className="styled-input" />
  </div>
);

export default Dashboard;
