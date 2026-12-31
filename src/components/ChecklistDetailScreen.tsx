import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  FileDown,
  Info,
  MessageSquare,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ChecklistItemStatus, ChecklistPhase, DocumentChecklist } from '../types';
import { PHASES } from '../data/templates';
import { getDocumentInfoByCategory } from '../data/documentInfo';
import { formatSummaryText, getChecklistStats, getItemStatus } from '../utils/storage';
import { downloadChecklistAsPdf } from '../utils/pdfExport';
import { DocumentInfoCard } from './DocumentInfoCard';

interface ChecklistDetailScreenProps {
  checklist: DocumentChecklist;
  onToggleItem: (itemId: string) => void;
  onSetItemStatus: (itemId: string, status: ChecklistItemStatus) => void;
  onUpdateNote: (itemId: string, note: string) => void;
  onAddItem: (phase: ChecklistPhase, title: string, required: boolean) => void;
  onDeleteItem: (itemId: string) => void;
  onSaveSnapshot: () => void;
  onResetChecklist: () => void;
  onDeleteChecklist: () => void;
  onNotify: (message: string) => void;
}

type ItemFilter = 'All' | 'Completed' | 'Missing' | 'Pending';

export function ChecklistDetailScreen({
  checklist,
  onToggleItem,
  onSetItemStatus,
  onUpdateNote,
  onAddItem,
  onDeleteItem,
  onSaveSnapshot,
  onResetChecklist,
  onDeleteChecklist,
  onNotify,
}: ChecklistDetailScreenProps) {
  const [filter, setFilter] = useState<ItemFilter>('All');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPhase, setNewPhase] = useState<ChecklistPhase>('Preparation');
  const [newRequired, setNewRequired] = useState(true);
  const [showDocInfo, setShowDocInfo] = useState(false);

  const stats = useMemo(() => getChecklistStats(checklist), [checklist]);
  const docInfo = useMemo(
    () => getDocumentInfoByCategory(checklist.category, checklist.title),
    [checklist.category, checklist.title]
  );

  const grouped = useMemo(() => {
    return PHASES.map((phase) => {
      const allInPhase = checklist.items.filter((i) => i.phase === phase);
      const visible = allInPhase.filter((i) => {
        const status = getItemStatus(i);
        if (filter === 'Completed') return status === 'completed';
        if (filter === 'Missing') return status === 'missing';
        if (filter === 'Pending') return status === 'pending';
        return true;
      });
      return {
        phase,
        total: allInPhase.length,
        done: allInPhase.filter((i) => getItemStatus(i) === 'completed').length,
        items: visible,
      };
    }).filter((g) => g.items.length > 0);
  }, [checklist.items, filter]);

  const handleCopySummary = async () => {
    const text = formatSummaryText(checklist);
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Checklist summary copied');
    } catch {
      onNotify('Could not copy automatically');
    }
  };

  const handleDownloadPdf = () => {
    const opened = downloadChecklistAsPdf(checklist);
    onNotify(
      opened
        ? 'Print dialog opened — choose "Save as PDF"'
        : 'Pop-up blocked — downloaded printable HTML report'
    );
  };

  const handleSaveNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddItem(newPhase, trimmed, newRequired);
    setNewTitle('');
    setShowAddForm(false);
    onNotify('Checklist item added');
  };

  const startNote = (itemId: string, existing?: string) => {
    setEditingNoteId(itemId);
    setNoteDraft(existing || '');
  };

  const saveNote = (itemId: string) => {
    onUpdateNote(itemId, noteDraft.trim());
    setEditingNoteId(null);
    setNoteDraft('');
    onNotify('Note saved');
  };

  return (
    <>
      <section className="card">
        <div className="card-top">
          <div>
            <span
              className={`pill ${
                stats.isReady
                  ? 'pill-ready'
                  : stats.missing > 0
                  ? 'pill-missing'
                  : 'pill-progress'
              }`}
            >
              {stats.isReady && <CheckCircle2 size={11} />}
              {stats.missing > 0 && <AlertTriangle size={11} />}
              {stats.isReady
                ? 'Ready to Submit'
                : stats.missing > 0
                ? `${stats.missing} missing`
                : `${stats.requiredCompleted}/${stats.requiredTotal} required done`}
            </span>
            <h2 className="card-title" style={{ fontSize: 18, marginTop: 8 }}>
              {checklist.title}
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: stats.isReady ? 'var(--accent)' : 'var(--primary)',
              }}
            >
              {stats.percent}%
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {stats.completed}/{stats.total} checks
            </div>
          </div>
        </div>

        <div className="progress-track" style={{ marginTop: 12, height: 8 }}>
          <div
            className={`progress-fill ${stats.isReady ? 'ready' : ''}`}
            style={{ width: `${stats.percent}%` }}
          />
        </div>

        <div className="status-summary-row">
          <div className="status-summary-pill completed">
            <span className="status-summary-num">{stats.completed}</span>
            <span>Completed</span>
          </div>
          <div className="status-summary-pill missing">
            <span className="status-summary-num">{stats.missing}</span>
            <span>Missing</span>
          </div>
          <div className="status-summary-pill pending">
            <span className="status-summary-num">{stats.pending}</span>
            <span>Pending</span>
          </div>
        </div>

        <div className="detail-meta-grid">
          <div className="meta-tile">
            <span className="meta-label">Languages</span>
            <span className="meta-val">
              {checklist.sourceLanguage}{' '}
              <ArrowRight size={11} style={{ verticalAlign: 'middle' }} />{' '}
              {checklist.targetLanguage}
            </span>
          </div>
          <div className="meta-tile">
            <span className="meta-label">Authority</span>
            <span className="meta-val">{checklist.authority}</span>
          </div>
          <div className="meta-tile">
            <span className="meta-label">Category</span>
            <span className="meta-val">{checklist.category}</span>
          </div>
          <div className="meta-tile">
            <span className="meta-label">Target Date</span>
            <span className="meta-val">{checklist.dueDate || 'Not set'}</span>
          </div>
        </div>

        <div className="btn-row" style={{ marginTop: 12 }}>
          <button type="button" className="btn btn-secondary" onClick={handleCopySummary}>
            <ClipboardCopy size={16} />
            Copy
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onSaveSnapshot}
          >
            <BookmarkCheck size={16} />
            Save
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowAddForm((v) => !v)}
          >
            <Plus size={16} />
            Add
          </button>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%', marginTop: 8, borderColor: 'var(--primary)', color: 'var(--primary)' }}
          onClick={handleDownloadPdf}
        >
          <FileDown size={16} />
          Download Checklist as PDF
        </button>
      </section>

      {showAddForm && (
        <form className="card form-stack" onSubmit={handleSaveNewItem}>
          <h3 className="section-title">Add Required Document</h3>
          <div className="field">
            <label htmlFor="new-item-title">Document / check title</label>
            <input
              id="new-item-title"
              className="input"
              placeholder="e.g., Translate embossed back seal"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-row-2">
            <div className="field">
              <label htmlFor="new-item-phase">Phase</label>
              <select
                id="new-item-phase"
                className="select"
                value={newPhase}
                onChange={(e) => setNewPhase(e.target.value as ChecklistPhase)}
              >
                {PHASES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="new-item-req">Requirement</label>
              <select
                id="new-item-req"
                className="select"
                value={newRequired ? 'required' : 'optional'}
                onChange={(e) => setNewRequired(e.target.value === 'required')}
              >
                <option value="required">Required</option>
                <option value="optional">Optional</option>
              </select>
            </div>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowAddForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Item
            </button>
          </div>
        </form>
      )}

      <button
        type="button"
        className="doc-info-toggle"
        onClick={() => setShowDocInfo((v) => !v)}
        aria-expanded={showDocInfo}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Info size={16} />
          Document Purpose &amp; Basic Requirements
        </span>
        {showDocInfo ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
      </button>

      {showDocInfo && <DocumentInfoCard info={docInfo} />}

      <div className="chip-row" role="tablist" aria-label="Filter checklist status">
        {(['All', 'Completed', 'Missing', 'Pending'] as ItemFilter[]).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            className={`chip ${filter === item ? 'active' : ''}`}
            onClick={() => setFilter(item)}
          >
            {item}
            {item === 'Missing' && stats.missing > 0 ? ` (${stats.missing})` : ''}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <div className="card empty-state">
          <CheckCircle2 size={26} />
          <h3>No {filter.toLowerCase()} documents</h3>
          <p>Switch the filter above to see all required checklist items.</p>
        </div>
      ) : (
        grouped.map((group) => (
          <section key={group.phase} className="phase-block">
            <div className="phase-header">
              <h3 className="phase-title">{group.phase}</h3>
              <span className="phase-count">
                {group.done}/{group.total}
              </span>
            </div>

            {group.items.map((item) => {
              const status = getItemStatus(item);
              const isCompleted = status === 'completed';
              const isMissing = status === 'missing';

              return (
                <div
                  key={item.id}
                  className={`item-card ${isCompleted ? 'completed' : ''} ${
                    isMissing ? 'missing' : ''
                  }`}
                >
                  <div className="item-row">
                    <button
                      type="button"
                      className={`check-btn ${isCompleted ? 'checked' : ''} ${
                        isMissing ? 'missing' : ''
                      }`}
                      onClick={() => onToggleItem(item.id)}
                      aria-label={
                        isCompleted
                          ? `Mark ${item.title} incomplete`
                          : `Mark ${item.title} complete`
                      }
                    >
                      {isCompleted && <Check size={14} strokeWidth={3} />}
                      {isMissing && <AlertTriangle size={13} strokeWidth={2.5} />}
                    </button>
                    <div className="item-body" onClick={() => onToggleItem(item.id)}>
                      <p className="item-title">{item.title}</p>
                      {item.description && (
                        <p className="item-desc">{item.description}</p>
                      )}
                      {item.note && editingNoteId !== item.id && (
                        <p className="item-note-preview">Note: {item.note}</p>
                      )}
                    </div>
                  </div>

                  {editingNoteId === item.id && (
                    <div className="form-stack" style={{ paddingLeft: 35 }}>
                      <textarea
                        className="textarea"
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder="Add translator reference, receipt ID, or reminder..."
                      />
                      <div className="btn-row">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          style={{ height: 36 }}
                          onClick={() => setEditingNoteId(null)}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          style={{ height: 36 }}
                          onClick={() => saveNote(item.id)}
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="item-actions" style={{ flexWrap: 'wrap', gap: 6 }}>
                    <div className="status-btn-group">
                      <button
                        type="button"
                        className={`status-pill-btn ${isCompleted ? 'active-completed' : ''}`}
                        onClick={() =>
                          onSetItemStatus(item.id, isCompleted ? 'pending' : 'completed')
                        }
                      >
                        <Check size={12} />
                        Completed
                      </button>
                      <button
                        type="button"
                        className={`status-pill-btn ${isMissing ? 'active-missing' : ''}`}
                        onClick={() =>
                          onSetItemStatus(item.id, isMissing ? 'pending' : 'missing')
                        }
                      >
                        <AlertTriangle size={12} />
                        Missing
                      </button>
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => startNote(item.id, item.note)}
                      >
                        <MessageSquare size={13} />
                        {item.note ? 'Edit note' : 'Note'}
                      </button>
                      <button
                        type="button"
                        className="mini-btn danger"
                        onClick={() => onDeleteItem(item.id)}
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        ))
      )}

      <div className="btn-row" style={{ marginTop: 4 }}>
        <button type="button" className="btn btn-secondary" onClick={onResetChecklist}>
          <RotateCcw size={15} />
          Reset Checks
        </button>
        <button type="button" className="btn btn-danger" onClick={onDeleteChecklist}>
          <Trash2 size={15} />
          Delete Packet
        </button>
      </div>
    </>
  );
}
