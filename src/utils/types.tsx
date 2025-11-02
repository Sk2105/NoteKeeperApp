interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  dateCreated: Date;
  dateModified: Date;
  isPinned: boolean;
}

export type { Note };