import React from "react";

export default function EndNode({ data }: any) {
  return (
    <div style={{ padding: 10, border: "2px solid red", borderRadius: 6 }}>
      <strong>End:</strong> {data?.title}
    </div>
  );
}
