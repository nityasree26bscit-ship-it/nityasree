import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileDown,
  Trash2,
} from 'lucide-react';
import { SavedChecklistSnapshot } from '../types';
import { downloadSnapshotAsPdf } from '../utils/pdfExport';

interface SavedChecklistsScreenProps {
  snapshots: SavedChecklistSnapshot[];
  onDeleteSnapshot: (id: string) => void;
  onOpenChecklist: (checklistId: string) => void;
  onBrowseChecklists: () => void;
  onNotify: (message: string) => void;
}

type SavedFilter = 'All' | 'Completed' | 'Pending';

export function SavedChecklistsScreen({
  snapshots,
  onDeleteSnapshot,
  onOpenChecklist,
  onBrowseChecklists,
  onNotify,
}: SavedChecklistsScreenProps) {
  const [filter, setFilter] = useState<SavedFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visible = useMemo(() => {
    return snapshots.filter((snap) => {
      const isComplete = snap.percent === 100 && snap.missingCount === 0;
      if (filter === 'Completed') return isComplete;
      if (filter === 'Pending') return !isComplete;
      return true;
    });
  }, [snapshots, filter]);

  const completedTotal = snapshots.filter(
    (s) => s.percent === 100 && s.missingCount === 0
  ).length;
  const pendingTotal = snapshots.length - completedTotal;

  return (
    <>
      <section className="card">
        <div className="doc-info-header">
          <div className="doc-info-icon">
            <BookmarkCheck size={20} />
          </div>
          <div>
            <h2 className="doc-info-title" style={{ fontSize: 16 }}>
              Saved Checklists
            </h2>
            <p className="doc-info-sub">
              View your saved completed and pending checklist snapshots
            </p>
          </div>
        </div>

        <div className="status-summary-row">
          <div className="status-summary-pill completed">
            <span className="status-summary-num">{completedTotal}</span>
            <span>Completed</span>
          </div>
          <div className="status-summary-pill pending">
            <span className="status-summary-num">{pendingTotal}</span>
            <span>Pending</span>
          </div>
          <div className="status-summary-pill prio-summary-low">
            <span className="status-summary-num">{snapshots.length}</span>
            <span>Total Saved</span>
          </div>
        </div>
      </section>

      <div className="chip-row" role="tablist" aria-label="Filter saved checklists">
        {(['All', 'Completed', 'Pending'] as SavedFilter[]).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            className={`chip ${filter === item ? 'active' : ''}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="card empty-state">
          <BookmarkCheck size={30} />
          <h3>No saved checklists yet</h3>
          <p>
            Open any checklist and tap <strong>Save Checklist</strong> to store a snapshot here.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 6 }}
            onClick={onBrowseChecklists}
          >
            Browse Checklists
            <ArrowRight size={15} />
          </button>
        </div>
      ) : (
        <div className="list-stack">
          {visible.map((snap) => {
            const isComplete = snap.percent === 100 && snap.missingCount === 0;
            const isExpanded = expandedId === snap.id;

            return (
              <div key={snap.id} className="card form-stack">
                <div className="card-top">
                  <div style={{ minWidth: 0 }}>
                    <h3 className="card-title">{snap.title}</h3>
                    <p className="card-meta" style={{ marginTop: 3 }}>
                      {snap.sourceLanguage} → {snap.targetLanguage} · {snap.category}
                    </p>
                  </div>
                  <span
                    className={`pill ${
                      isComplete ? 'pill-ready' : 'pill-progress'
                    }`}
                  >
                    {isComplete ? (
                      <CheckCircle2 size={11} />
                    ) : (
                      <Clock size={11} />
                    )}
                    {isComplete ? 'Completed' : 'Pending'}
                  </span>
                </div>

                <div className="progress-row">
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${isComplete ? 'ready' : ''}`}
                      style={{ width: `${snap.percent}%` }}
                    />
                  </div>
                  <span className="progress-label">{snap.percent}%</span>
                </div>

                <div className="prog-phase-meta">
                  <span>
                    {snap.completedCount} completed · {snap.pendingCount} pending
                    {snap.missingCount > 0 ? ` · ${snap.missingCount} missing` : ''}
                  </span>
                  <span>{snap.savedAt}</span>
                </div>

                <div className="item-actions" style={{ flexWrap: 'wrap', gap: 6 }}>
                  <button
                    type="button"
                    className="mini-btn"
                    onClick={() => setExpandedId(isExpanded ? null : snap.id)}
                    style={{ color: 'var(--primary)', fontWeight: 600 }}
                  >
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    {isExpanded ? 'Hide Items' : 'View Saved Items'}
                  </button>

                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() => {
                        const opened = downloadSnapshotAsPdf(snap);
                        onNotify(
                          opened
                            ? 'Print dialog opened — choose "Save as PDF"'
                            : 'Pop-up blocked — downloaded printable HTML report'
                        );
                      }}
                      style={{ color: 'var(--primary)' }}
                    >
                      <FileDown size={13} />
                      PDF
                    </button>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() => onOpenChecklist(snap.sourceChecklistId)}
                    >
                      Open Live
                      <ArrowRight size={12} />
                    </button>
                    <button
                      type="button"
                      className="mini-btn danger"
                      onClick={() => onDeleteSnapshot(snap.id)}
                      aria-label={`Delete saved checklist ${snap.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="saved-items-list">
                    {snap.items.map((item) => (
                      <div key={item.id} className="saved-item-row">
                        {item.status === 'completed' ? (
                          <CheckCircle2 size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                        ) : item.status === 'missing' ? (
                          <AlertTriangle size={14} color="var(--danger)" style={{ flexShrink: 0 }} />
                        ) : (
                          <Clock size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                        )}
                        <span className="saved-item-title">{item.title}</span>
                        <span className="saved-item-tag">{item.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
