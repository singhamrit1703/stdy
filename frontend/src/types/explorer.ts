export interface ExplorerFile {
  id: string;
  name: string;
  extension: string;
  content?: string;
  isPinned?: boolean;
  isFavorite?: boolean;
}

export interface FolderChildren {
  folders: ExplorerFolder[];
  files: ExplorerFile[];
}

export interface ExplorerFolder {
  id: string;
  name: string;
  type: "NORMAL" | "DAY";
  dayNumber: number | null;
  parentId: string | null;
  children: FolderChildren;
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  id: string;
  name: string;
  type: "folder" | "file";
}