import {
  AppPreferences,
  DocumentChecklist,
  SavedChecklistSnapshot,
  ThemeMode,
  UploadedDocument,
  UserProfile,
} from '../types';
import { getSeedChecklists } from '../data/templates';

const CHECKLISTS_KEY = 'transcheck_checklists_v1';
const THEME_KEY = 'transcheck_theme_v1';
const WELCOME_KEY = 'transcheck_welcome_seen_v1';
const USERS_KEY = 'transcheck_users_v1';
const SESSION_KEY = 'transcheck_session_v1';
const PREFERRED_LANG_KEY = 'transcheck_preferred_lang_v1';
const UPLOADED_DOCS_KEY = 'transcheck_uploaded_docs_v1';
const SAVED_SNAPSHOTS_KEY = 'transcheck_saved_snapshots_v1';
const PREFS_KEY = 'transcheck_prefs_v1';

export const DEFAULT_PREFS: AppPreferences = {
  notifyPending: true,
  notifyDeadlines: true,
  notifyMissing: true,
  localOnlyPrivacy: true,
  autoBackupReminder: false,
};

export function loadAppPreferences(): AppPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<AppPreferences>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function saveAppPreferences(prefs: AppPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

interface StoredUser extends UserProfile {
  password: string;
}

export function loadChecklists(): DocumentChecklist[] {
  try {
    const raw = localStorage.getItem(CHECKLISTS_KEY);
    if (!raw) {
      const seed = getSeedChecklists();
      localStorage.setItem(CHECKLISTS_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as DocumentChecklist[];
    }
  } catch {
    // Fallback to seed data if storage is unavailable or corrupted
  }
  return getSeedChecklists();
}

export function saveChecklists(checklists: DocumentChecklist[]): void {
  try {
    localStorage.setItem(CHECKLISTS_KEY, JSON.stringify(checklists));
  } catch {
    // Ignore storage quota issues silently
  }
}

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function loadHasSeenWelcome(): boolean {
  try {
    return localStorage.getItem(WELCOME_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveHasSeenWelcome(seen: boolean): void {
  try {
    localStorage.setItem(WELCOME_KEY, seen ? 'true' : 'false');
  } catch {
    // Ignore
  }
}

export function loadPreferredLanguage(): string {
  try {
    return localStorage.getItem(PREFERRED_LANG_KEY) || 'English';
  } catch {
    return 'English';
  }
}

export function savePreferredLanguage(language: string): void {
  try {
    localStorage.setItem(PREFERRED_LANG_KEY, language);
  } catch {
    // Ignore
  }
}

export function loadUploadedDocs(): UploadedDocument[] {
  try {
    const raw = localStorage.getItem(UPLOADED_DOCS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as UploadedDocument[]) : [];
  } catch {
    return [];
  }
}

export function saveUploadedDocs(docs: UploadedDocument[]): void {
  try {
    localStorage.setItem(UPLOADED_DOCS_KEY, JSON.stringify(docs));
  } catch {
    // Ignore
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function loadSavedSnapshots(): SavedChecklistSnapshot[] {
  try {
    const raw = localStorage.getItem(SAVED_SNAPSHOTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedChecklistSnapshot[]) : [];
  } catch {
    return [];
  }
}

export function saveSnapshots(snapshots: SavedChecklistSnapshot[]): void {
  try {
    localStorage.setItem(SAVED_SNAPSHOTS_KEY, JSON.stringify(snapshots));
  } catch {
    // Ignore
  }
}

export function createSnapshotFromChecklist(
  checklist: DocumentChecklist
): SavedChecklistSnapshot {
  const stats = getChecklistStats(checklist);
  return {
    id: `snap_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    sourceChecklistId: checklist.id,
    title: checklist.title,
    category: checklist.category,
    sourceLanguage: checklist.sourceLanguage,
    targetLanguage: checklist.targetLanguage,
    completedCount: stats.completed,
    pendingCount: stats.pending,
    missingCount: stats.missing,
    totalCount: stats.total,
    percent: stats.percent,
    savedAt: new Date().toLocaleString([], {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
    items: checklist.items.map((item) => ({
      id: item.id,
      title: item.title,
      phase: item.phase,
      status: getItemStatus(item),
    })),
  };
}

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]): void {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore
  }
}

export function loadCurrentUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserProfile;
    if (parsed && parsed.email && parsed.name) return parsed;
  } catch {
    // Ignore
  }
  return null;
}

export function saveCurrentUser(user: UserProfile): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    // Ignore
  }
}

export function clearCurrentUser(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}

export function registerLocalUser(
  name: string,
  email: string,
  password: string
): { user?: UserProfile; error?: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedName = name.trim();
  const users = loadUsers();

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { error: 'An account with this email already exists. Please login.' };
  }

  const newUser: StoredUser = {
    name: trimmedName,
    email: normalizedEmail,
    password,
    createdAt: new Date().toISOString(),
  };
  saveUsers([...users, newUser]);

  const profile: UserProfile = {
    name: newUser.name,
    email: newUser.email,
    createdAt: newUser.createdAt,
  };
  saveCurrentUser(profile);
  return { user: profile };
}

export function loginLocalUser(
  email: string,
  password: string
): { user?: UserProfile; error?: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const users = loadUsers();
  const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!found || found.password !== password) {
    return { error: 'Invalid email or password. Please check your details or sign up.' };
  }

  const profile: UserProfile = {
    name: found.name,
    email: found.email,
    createdAt: found.createdAt,
  };
  saveCurrentUser(profile);
  return { user: profile };
}

export function updateLocalUserProfile(
  currentEmail: string,
  newName: string,
  newEmail: string
): { user?: UserProfile; error?: string } {
  const trimmedName = newName.trim();
  const normalizedNewEmail = newEmail.trim().toLowerCase();
  const normalizedCurrent = currentEmail.trim().toLowerCase();

  if (trimmedName.length < 2) {
    return { error: 'Please enter a valid full name.' };
  }
  if (!normalizedNewEmail || !normalizedNewEmail.includes('@')) {
    return { error: 'Please enter a valid email address.' };
  }

  const users = loadUsers();
  if (
    normalizedNewEmail !== normalizedCurrent &&
    users.some((u) => u.email.toLowerCase() === normalizedNewEmail)
  ) {
    return { error: 'That email address is already registered to another account.' };
  }

  let updatedProfile: UserProfile | null = null;
  const nextUsers = users.map((u) => {
    if (u.email.toLowerCase() === normalizedCurrent) {
      updatedProfile = {
        name: trimmedName,
        email: normalizedNewEmail,
        createdAt: u.createdAt,
      };
      return {
        ...u,
        name: trimmedName,
        email: normalizedNewEmail,
      };
    }
    return u;
  });

  if (updatedProfile) {
    saveUsers(nextUsers);
    saveCurrentUser(updatedProfile);
    return { user: updatedProfile };
  }

  // Fallback for session-only profile
  const fallback: UserProfile = {
    name: trimmedName,
    email: normalizedNewEmail,
    createdAt: new Date().toISOString(),
  };
  saveCurrentUser(fallback);
  return { user: fallback };
}

export function getItemStatus(item: DocumentChecklist['items'][number]) {
  if (item.status === 'missing') return 'missing';
  if (item.status === 'completed' || item.completed) return 'completed';
  return 'pending';
}

export function getChecklistStats(checklist: DocumentChecklist) {
  const total = checklist.items.length;
  const completed = checklist.items.filter((i) => getItemStatus(i) === 'completed').length;
  const missing = checklist.items.filter((i) => getItemStatus(i) === 'missing').length;
  const pending = Math.max(0, total - completed - missing);
  const requiredItems = checklist.items.filter((i) => i.required);
  const requiredCompleted = requiredItems.filter(
    (i) => getItemStatus(i) === 'completed'
  ).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const isReady =
    total > 0 && requiredCompleted === requiredItems.length && missing === 0;
  return {
    total,
    completed,
    missing,
    pending,
    requiredTotal: requiredItems.length,
    requiredCompleted,
    percent,
    isReady,
  };
}

export function formatSummaryText(checklist: DocumentChecklist): string {
  const stats = getChecklistStats(checklist);
  const lines = [
    `TRANSCHECK — ${checklist.title}`,
    `Category: ${checklist.category}`,
    `Languages: ${checklist.sourceLanguage} → ${checklist.targetLanguage}`,
    `Authority: ${checklist.authority}`,
    checklist.dueDate ? `Due Date: ${checklist.dueDate}` : null,
    `Progress: ${stats.completed}/${stats.total} (${stats.percent}%) | Missing: ${stats.missing}`,
    '',
    ...checklist.items.map((i) => {
      const status = getItemStatus(i);
      const tag =
        status === 'completed'
          ? '[COMPLETED]'
          : status === 'missing'
          ? '[MISSING]'
          : '[PENDING]';
      return `${tag} [${i.phase}] ${i.title}${i.required ? ' *' : ''}${
        i.note ? ` — Note: ${i.note}` : ''
      }`;
    }),
    '',
    '* Required document',
  ].filter(Boolean);
  return lines.join('\n');
}
