import React from "react";
import Sidebar from "./components/Canvas/Sidebar";
import FlowCanvas from "./components/Canvas/FlowCanvas";
import SimulatorPanel from "./components/Simulator/SimulatorPanel";

export default function App() {
  return (
    <div style={{ height: "100vh", display: "flex", fontFamily: "Arial, sans-serif" }}>
      <Sidebar />
      <FlowCanvas />
      <div style={{ width: 320, borderLeft: "1px solid #eee", padding: 12 }}>
        <h3 style={{ marginTop: 0 }}>Inspector & Simulator</h3>
        <SimulatorPanel />
      </div>
    </div>
  );
}
