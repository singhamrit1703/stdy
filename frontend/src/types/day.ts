export interface StudyFile {
  id: string;
  name: string;
  type: string;
}

export interface StudyDay {
  id: string;
  dayNumber: number;
  title: string;
  files: StudyFile[];
}