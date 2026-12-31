import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flag,
} from 'lucide-react';
import { ChecklistItem, DocumentChecklist } from '../types';
import { getItemStatus } from '../utils/storage';

interface PriorityChecklistScreenProps {
  checklists: DocumentChecklist[];
  onMarkItemDone: (checklistId: string, itemId: string) => void;
  onOpenChecklist: (checklistId: string) => void;
}

type PriorityLevel = 'High' | 'Medium' | 'Low';
type PriorityFilter = 'All' | PriorityLevel;

interface PriorityEntry {
  checklistId: string;
  checklistTitle: string;
  item: ChecklistItem;
  level: PriorityLevel;
  reason: string;
}

function getPriority(
  item: ChecklistItem,
  status: 'missing' | 'pending'
): { level: PriorityLevel; reason: string } {
  if (status === 'missing') {
    return {
      level: 'High',
      reason: 'Flagged missing — resolve first to avoid delays.',
    };
  }
  if (item.required && (item.phase === 'Preparation' || item.phase === 'Certification')) {
    return {
      level: 'High',
      reason: `Required ${item.phase.toLowerCase()} step — needed before filing.`,
    };
  }
  if (item.required) {
    return {
      level: 'Medium',
      reason: `Required ${item.phase.toLowerCase()} step — complete next.`,
    };
  }
  return {
    level: 'Low',
    reason: 'Optional check — helpful polish after main items are done.',
  };
}

const PRIORITY_RANK: Record<PriorityLevel, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

export function PriorityChecklistScreen({
  checklists,
  onMarkItemDone,
  onOpenChecklist,
}: PriorityChecklistScreenProps) {
  const [filter, setFilter] = useState<PriorityFilter>('All');

  const entries = useMemo<PriorityEntry[]>(() => {
    const list: PriorityEntry[] = [];
    checklists.forEach((checklist) => {
      checklist.items.forEach((item) => {
        const status = getItemStatus(item);
        if (status === 'completed') return;
        const { level, reason } = getPriority(item, status);
        list.push({
          checklistId: checklist.id,
          checklistTitle: checklist.title,
          item,
          level,
          reason,
        });
      });
    });
    return list.sort((a, b) => PRIORITY_RANK[a.level] - PRIORITY_RANK[b.level]);
  }, [checklists]);

  const counts = useMemo(() => {
    return {
      High: entries.filter((e) => e.level === 'High').length,
      Medium: entries.filter((e) => e.level === 'Medium').length,
      Low: entries.filter((e) => e.level === 'Low').length,
    };
  }, [entries]);

  const visible = useMemo(() => {
    if (filter === 'All') return entries;
    return entries.filter((e) => e.level === filter);
  }, [entries, filter]);

  return (
    <>
      <section className="card">
        <div className="doc-info-header">
          <div className="doc-info-icon">
            <Flag size={20} />
          </div>
          <div>
            <h2 className="doc-info-title" style={{ fontSize: 16 }}>
              Priority Follow-Up Checklist
            </h2>
            <p className="doc-info-sub">
              Focus on High priority actions first to finish faster
            </p>
          </div>
        </div>

        <div className="status-summary-row">
          <div className="status-summary-pill prio-summary-high">
            <span className="status-summary-num">{counts.High}</span>
            <span>High</span>
          </div>
          <div className="status-summary-pill prio-summary-medium">
            <span className="status-summary-num">{counts.Medium}</span>
            <span>Medium</span>
          </div>
          <div className="status-summary-pill prio-summary-low">
            <span className="status-summary-num">{counts.Low}</span>
            <span>Low</span>
          </div>
        </div>
      </section>

      <div className="chip-row" role="tablist" aria-label="Filter by priority">
        {(['All', 'High', 'Medium', 'Low'] as PriorityFilter[]).map((level) => (
          <button
            key={level}
            type="button"
            role="tab"
            aria-selected={filter === level}
            className={`chip ${filter === level ? 'active' : ''}`}
            onClick={() => setFilter(level)}
          >
            {level}
            {level !== 'All' ? ` (${counts[level]})` : ` (${entries.length})`}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="card empty-state">
          <CheckCircle2 size={32} color="var(--accent)" />
          <h3>
            {entries.length === 0
              ? 'No Pending Priorities!'
              : `No ${filter} priority items`}
          </h3>
          <p>
            {entries.length === 0
              ? 'All checklist actions across your document packets are complete.'
              : 'Select another priority filter to view remaining actions.'}
          </p>
        </div>
      ) : (
        <div className="list-stack">
          {visible.map((entry) => (
            <div
              key={`${entry.checklistId}_${entry.item.id}`}
              className={`item-card prio-card-${entry.level.toLowerCase()}`}
            >
              <div className="card-top" style={{ alignItems: 'center' }}>
                <span className={`pill prio-badge-${entry.level.toLowerCase()}`}>
                  <Flag size={11} />
                  {entry.level} Priority
                </span>
                <span className="pill pill-neutral">{entry.item.phase}</span>
              </div>

              <div>
                <p className="item-title">{entry.item.title}</p>
                <p className="card-meta" style={{ marginTop: 2 }}>
                  Packet: <strong>{entry.checklistTitle}</strong>
                </p>
                <p className="item-desc" style={{ marginTop: 5 }}>
                  {entry.reason}
                </p>
              </div>

              <div className="btn-row" style={{ marginTop: 2 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ height: 36, fontSize: 12.5 }}
                  onClick={() => onOpenChecklist(entry.checklistId)}
                >
                  Open Packet
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ height: 36, fontSize: 12.5 }}
                  onClick={() => onMarkItemDone(entry.checklistId, entry.item.id)}
                >
                  <Check size={14} />
                  Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
