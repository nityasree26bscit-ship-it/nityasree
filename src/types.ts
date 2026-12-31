export type ChecklistPhase =
  | 'Preparation'
  | 'Translation'
  | 'Certification'
  | 'Submission';

export type DocumentCategory =
  | 'Civil Records'
  | 'Identity & Travel'
  | 'Education'
  | 'Legal & Police'
  | 'Medical'
  | 'Custom';

export type ChecklistItemStatus = 'pending' | 'completed' | 'missing';

export interface ChecklistItem {
  id: string;
  title: string;
  description?: string;
  phase: ChecklistPhase;
  required: boolean;
  completed: boolean;
  status?: ChecklistItemStatus;
  note?: string;
}

export interface DocumentChecklist {
  id: string;
  title: string;
  category: DocumentCategory;
  sourceLanguage: string;
  targetLanguage: string;
  authority: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  items: ChecklistItem[];
}

export interface DocumentTemplate {
  id: string;
  title: string;
  category: DocumentCategory;
  subtitle: string;
  authorityHint: string;
  items: Omit<ChecklistItem, 'id' | 'completed'>[];
}

export type AppTab =
  | 'home'
  | 'checklist'
  | 'documents'
  | 'profile'
  | 'guide'
  | 'language'
  | 'eligibility'
  | 'upload'
  | 'assessment'
  | 'missing'
  | 'priority'
  | 'progress'
  | 'saved'
  | 'services'
  | 'process'
  | 'notifications'
  | 'help'
  | 'settings';

export interface UploadedDocument {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  extension: 'PDF' | 'JPG' | 'PNG';
  category: string;
  uploadedAt: string;
}

export interface SavedChecklistSnapshot {
  id: string;
  sourceChecklistId: string;
  title: string;
  category: DocumentCategory;
  sourceLanguage: string;
  targetLanguage: string;
  completedCount: number;
  pendingCount: number;
  missingCount: number;
  totalCount: number;
  percent: number;
  savedAt: string;
  items: {
    id: string;
    title: string;
    phase: ChecklistPhase;
    status: ChecklistItemStatus;
  }[];
}
export type ThemeMode = 'light' | 'dark';
export type AuthMode = 'login' | 'register';

export interface UserProfile {
  name: string;
  email: string;
  createdAt: string;
}

export interface AppPreferences {
  notifyPending: boolean;
  notifyDeadlines: boolean;
  notifyMissing: boolean;
  localOnlyPrivacy: boolean;
  autoBackupReminder: boolean;
}
