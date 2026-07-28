export interface TreeNode {
  id: string;
  name: string;
  type: "folder" | "file";
  extension?: string;
  parentId: string | null;
  children?: TreeNode[];
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  node: TreeNode | null;
}

export type ExplorerAction =
  | "new-file"
  | "new-folder"
  | "rename"
  | "delete";