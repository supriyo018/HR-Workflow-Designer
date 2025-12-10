import React from "react";

export default function StartNode({ data }: any) {
  return (
    <div style={{ padding: 10, border: "2px solid green", borderRadius: 6 }}>
      <strong>Start:</strong> {data?.title}
    </div>
  );
}
