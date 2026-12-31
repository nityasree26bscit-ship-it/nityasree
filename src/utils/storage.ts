import { DocumentChecklist, ThemeMode } from '../types';
import { getSeedChecklists } from '../data/templates';

const CHECKLISTS_KEY = 'transcheck_checklists_v1';
const THEME_KEY = 'transcheck_theme_v1';
const WELCOME_KEY = 'transcheck_welcome_seen_v1';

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

export function getChecklistStats(checklist: DocumentChecklist) {
  const total = checklist.items.length;
  const completed = checklist.items.filter((i) => i.completed).length;
  const requiredItems = checklist.items.filter((i) => i.required);
  const requiredCompleted = requiredItems.filter((i) => i.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const isReady = total > 0 && requiredCompleted === requiredItems.length;
  return {
    total,
    completed,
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
    `Progress: ${stats.completed}/${stats.total} (${stats.percent}%)`,
    '',
    ...checklist.items.map(
      (i) => `${i.completed ? '[x]' : '[ ]'} [${i.phase}] ${i.title}${i.required ? ' *' : ''}${i.note ? ` — Note: ${i.note}` : ''}`
    ),
    '',
    '* Required item',
  ].filter(Boolean);
  return lines.join('\n');
}
