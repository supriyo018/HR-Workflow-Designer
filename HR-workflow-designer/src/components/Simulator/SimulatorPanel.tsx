import React, { useEffect, useState } from "react";
import client from "../../api/client";

type Graph = { nodes: any[]; edges: any[] };

export default function SimulatorPanel() {
  const [graph, setGraph] = useState<Graph>({ nodes: [], edges: [] });
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    function receive(e: any) {
      setGraph(e.detail);
    }
    window.addEventListener("hr:graph", receive as EventListener);
    return () => window.removeEventListener("hr:graph", receive as EventListener);
  }, []);

  const refresh = () => {
    window.dispatchEvent(new CustomEvent("hr:getGraph"));
  };

  const simulate = async () => {
    refresh();
    await new Promise((r) => setTimeout(r, 120));

    const resp = await client.post("/simulate", graph);
    setLogs(resp.data.logs || []);
  };

  return (
    <div>
      <button onClick={refresh}>Refresh Graph</button>
      <button onClick={simulate} style={{ marginLeft: 8 }}>
        Simulate
      </button>

      <h4>Logs</h4>
      <div style={{ border: "1px solid #ddd", padding: 8, height: 200, overflow: "auto" }}>
        {logs.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
  );
}
