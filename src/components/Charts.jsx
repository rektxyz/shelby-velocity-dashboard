import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Race 1", speed: 200 },
  { name: "Race 2", speed: 220 },
  { name: "Race 3", speed: 210 },
];

const Charts = () => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="speed" stroke="#8884d8" />
    </LineChart>
  </ResponsiveContainer>
);

export default Charts;

