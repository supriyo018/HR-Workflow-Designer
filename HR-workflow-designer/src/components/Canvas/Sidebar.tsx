import React from "react";

function dispatchAddNode(type: string) {
  window.dispatchEvent(new CustomEvent("hr:addNode", { detail: { type } }));
}

export default function Sidebar() {
  return (
    <div style={{ width: 200, borderRight: "1px solid #eee", padding: 12 }}>
      <h3>Add Node</h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <button onClick={() => dispatchAddNode("start")}>+ Start Node</button>
        <button onClick={() => dispatchAddNode("task")}>+ Task Node</button>
        <button onClick={() => dispatchAddNode("approval")}>+ Approval Node</button>
        <button onClick={() => dispatchAddNode("end")}>+ End Node</button>
      </div>

      <hr />

      <ul style={{ fontSize: 13, color: "#666" }}>
        <li>Click nodes to select</li>
        <li>Edit title in inspector</li>
        <li>Delete key removes node</li>
      </ul>
    </div>
  );
}
