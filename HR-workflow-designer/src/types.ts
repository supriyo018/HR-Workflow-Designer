export type NodeType = "start" | "task" | "approval" | "automated" | "end";

export interface BaseNodeData {
  id: string;
  title?: string;
}
