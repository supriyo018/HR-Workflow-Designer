import React from "react";
import { Node } from "react-flow-renderer";

type Props = {
  node: Node;
  onSave: (id: string, data: any) => void;
};

export default function NodeFormPanel({ node, onSave }: Props) {
  const [title, setTitle] = React.useState(node.data?.title || "");

  React.useEffect(() => {
    setTitle(node.data?.title || "");
  }, [node]);

  return (
    <div>
      <label>ID</label>
      <div style={{ padding: 6, background: "#f5f5f5", marginBottom: 10 }}>{node.id}</div>

      <label>Title</label>
      <input
        style={{ width: "100%", marginBottom: 10, padding: 6 }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={() => onSave(node.id, { title })}>Save</button>
    </div>
  );
}
