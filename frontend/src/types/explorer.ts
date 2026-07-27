export interface ExplorerFile {
  id: string;
  name: string;
  extension: string;
}

export interface FolderChildren {
  folders: ExplorerFolder[];
  files: ExplorerFile[];
}

export interface ExplorerFolder {
  id: string;
  name: string;
  children: FolderChildren;
}