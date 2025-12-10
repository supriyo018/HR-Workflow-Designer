import React from "react";

export default function TaskNode({ data }: any) {
  return (
    <div style={{ padding: 10, border: "2px solid blue", borderRadius: 6 }}>
      <strong>Task:</strong> {data?.title}
    </div>
  );
}
