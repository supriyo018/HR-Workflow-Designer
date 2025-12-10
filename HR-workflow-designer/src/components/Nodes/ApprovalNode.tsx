import React from "react";

export default function ApprovalNode({ data }: any) {
  return (
    <div style={{ padding: 10, border: "2px solid orange", borderRadius: 6 }}>
      <strong>Approval:</strong> {data?.title}
    </div>
  );
}
