import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
  Label,
} from "recharts";
// import { BsArrow90DegDown } from "react-icons/bs";

// import { TbHexagonLetterAFilled } from "react-icons/tb";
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
  { label: "⬇️ QC/MA-A", time: 10 },
  { label: "⬇️ P/PC-A", time: 40 },
  { label: "⬇️ Paper-E", time: 100 },
];

export default function Graph() {
  return (
    <div className="p-6">
      <h2 className="text-5xl font-bold mb-4" style={{ color: "blue" }}>
        Breakdown Timeline
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart
          data={data}
          margin={{ top: 0, right: 30, left: 20, bottom: 40 }}
        >
          <XAxis
            dataKey="time"
            type="number"
            domain={[0, 150]}
            ticks={[0, 10, 30, 40, 90, 100, 140]} // 👈 custom ticks
            tickFormatter={(tick) => `Time=${tick}min`}
            tick={{
              fill: "#000", // 👈 Color of the tick text
              fontSize: 14,
              fontWeight: "bold",
            }}
            label={{
              value: "Time →",
              position: "bottom",
              offset: 10,
              fontSize: "15",
              fill: "#000",
              fontWeight: "bold",
            }}
          />
          <YAxis
            type="category"
            dataKey="state"
            domain={["OFF", "ON", ""]} // 👈 pad top & bottom
            ticks={["OFF", "ON"]}
            tick={{
              dy: 5,
              fontWeight: "bold",
              fill: "#000",
              fontSize: 14,
            }}
            label={{
              value: "Breakdown(Type,Number,Unit)→ ",
              angle: -90,
              position: "insideCentre",
              dx: -25,
              fill: "#000",
              fontWeight: "bold",
              fontSize: "15",
            }}
          />
          <Tooltip formatter={(value, name) => [value, "Time"]} />

          {/* Breakdown Areas */}
          <ReferenceArea
            x1={10}
            x2={30}
            y1="OFF"
            y2="ON"
            stroke="#0af806"
            strokeOpacity={3}
            fill="#0af806"
            fillOpacity={1}
          />
          <ReferenceArea
            x1={40}
            x2={90}
            y1="OFF"
            y2="ON"
            stroke="#0af806"
            strokeOpacity={3}
            fill="#0af806"
            fillOpacity={1}
          />
          <ReferenceArea
            x1={100}
            x2={140}
            y1="OFF"
            y2="ON"
            stroke="#0af806"
            strokeOpacity={3}
            fill="#0af806"
            fillOpacity={1}
          />

          {/* Breakdown Labels */}
          {breakdowns.map((b, i) => (
            <ReferenceArea
              key={i}
              x1={b.time - 0}
              x2={b.time + 0}
              y1="OFF"
              y2="ON"
              stroke="#000"
              strokeDasharray="3 3"
            >
              <Label
                value={b.label}
                position="top"
                offset={15}
                style={{ fontSize: 15, fontWeight: "bold", fill: "#000" }}
              />
            </ReferenceArea>
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
