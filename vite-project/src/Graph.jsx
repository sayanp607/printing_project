import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
  Label,
} from "recharts";
import "./Graph.css";

// Sample Data
const data = [
  { time: 0 },
  { time: 10, state: "OFF" },
  { time: 30, state: "ON", label: "QC/MA – A" },
  { time: 40, state: "OFF" },
  { time: 90, state: "ON", label: "P/PC-A" },
  { time: 100, state: "OFF" },
  { time: 140, state: "ON", label: "Paper-E" },
];

const breakdowns = [
  { label: "⬇️ QC/MA-A", time: 16 },
  { label: "⬇️ P/PC-A", time: 45 },
  { label: "⬇️ Paper-E", time: 105 },
];

// Hook to detect mobile screen
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 767);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile;
}

export default function Graph() {
  const isMobile = useIsMobile();

  const labelFontSize = isMobile ? 8 : 15;
  const tickFontSize = isMobile ? 10 : 14;

  return (
    <div className="graph-section">
      <h2 className="timeline" style={{ color: "blue" }}>
        Breakdown Timeline
      </h2>
      <div className="graph-rotate-wrapper">
        <ResponsiveContainer width="50%" height={300}>
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 30, left: 10, bottom: 90 }}
          >
            <XAxis
              dataKey="time"
              type="number"
              domain={[0, 150]}
              ticks={[0, 10, 30, 40, 90, 100, 140]}
              tickFormatter={(tick) => `Time=${tick}min`}
              tick={{
                fill: "#000",
                fontSize: tickFontSize,
                fontWeight: "bold",
              }}
              label={{
                value: "Time →",
                position: "bottom",
                offset: 10,
                fontSize: 15,
                fill: "#000",
                fontWeight: "bold",
              }}
            />
            <YAxis
              type="category"
              dataKey="state"
              domain={["OFF", "ON", ""]}
              ticks={["OFF", "ON"]}
              tick={{
                dy: 0,
                fontWeight: "bold",
                fill: "#000",
                fontSize: tickFontSize,
              }}
              label={{
                value: "Breakdown(Type,No.,Unit)→ ",
                angle: -90,
                position: "insideCentre",
                dx: -25,
                fill: "#000",
                fontWeight: "bold",
                fontSize: 15,
              }}
            />
            <Tooltip formatter={(value, name) => [value, "Time"]} />

            {/* Breakdown Areas */}
            <ReferenceArea x1={10} x2={30} y1="OFF" y2="ON" fill="#0af806" fillOpacity={1} />
            <ReferenceArea x1={40} x2={90} y1="OFF" y2="ON" fill="#0af806" fillOpacity={1} />
            <ReferenceArea x1={100} x2={140} y1="OFF" y2="ON" fill="#0af806" fillOpacity={1} />

            {/* Breakdown Labels */}
            {breakdowns.map((b, i) => (
              <ReferenceArea
                key={i}
                x1={b.time}
                x2={b.time}
                y1="OFF"
                y2="ON"
                stroke="#000"
                strokeDasharray="3 3"
              >
                <Label
                  value={b.label}
                  position="top"
                  offset={15}
                  style={{
                    fontSize: labelFontSize,
                    fontWeight: "bold",
                    fill: "#000",
                  }}
                />
              </ReferenceArea>
            ))}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
