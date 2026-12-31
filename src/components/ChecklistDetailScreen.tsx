import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Info,
  MessageSquare,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ChecklistPhase, DocumentChecklist } from '../types';
import { PHASES } from '../data/templates';
import { getDocumentInfoByCategory } from '../data/documentInfo';
import { formatSummaryText, getChecklistStats } from '../utils/storage';
import { DocumentInfoCard } from './DocumentInfoCard';

interface ChecklistDetailScreenProps {
  checklist: DocumentChecklist;
  onToggleItem: (itemId: string) => void;
  onUpdateNote: (itemId: string, note: string) => void;
  onAddItem: (phase: ChecklistPhase, title: string, required: boolean) => void;
  onDeleteItem: (itemId: string) => void;
  onResetChecklist: () => void;
  onDeleteChecklist: () => void;
  onNotify: (message: string) => void;
}

type ItemFilter = 'All' | 'Pending' | 'Done';

export function ChecklistDetailScreen({
  checklist,
  onToggleItem,
  onUpdateNote,
  onAddItem,
  onDeleteItem,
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
        if (filter === 'Pending') return !i.completed;
        if (filter === 'Done') return i.completed;
        return true;
      });
      return {
        phase,
        total: allInPhase.length,
        done: allInPhase.filter((i) => i.completed).length,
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
            <span className={`pill ${stats.isReady ? 'pill-ready' : 'pill-progress'}`}>
              {stats.isReady && <CheckCircle2 size={11} />}
              {stats.isReady ? 'Ready to Submit' : `${stats.requiredCompleted}/${stats.requiredTotal} required done`}
            </span>
            <h2 className="card-title" style={{ fontSize: 18, marginTop: 8 }}>
              {checklist.title}
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: stats.isReady ? 'var(--accent)' : 'var(--primary)' }}>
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
            Copy Summary
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowAddForm((v) => !v)}
          >
            <Plus size={16} />
            Add Item
          </button>
        </div>
      </section>

      {showAddForm && (
        <form className="card form-stack" onSubmit={handleSaveNewItem}>
          <h3 className="section-title">Add Custom Check</h3>
          <div className="field">
            <label htmlFor="new-item-title">Check title</label>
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

      <div className="chip-row">
        {(['All', 'Pending', 'Done'] as ItemFilter[]).map((item) => (
          <button
            key={item}
            type="button"
            className={`chip ${filter === item ? 'active' : ''}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <div className="card empty-state">
          <CheckCircle2 size={26} />
          <h3>Nothing here</h3>
          <p>Switch the filter to see all checklist steps.</p>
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

            {group.items.map((item) => (
              <div
                key={item.id}
                className={`item-card ${item.completed ? 'completed' : ''}`}
              >
                <div className="item-row">
                  <button
                    type="button"
                    className={`check-btn ${item.completed ? 'checked' : ''}`}
                    onClick={() => onToggleItem(item.id)}
                    aria-label={item.completed ? `Mark ${item.title} incomplete` : `Mark ${item.title} complete`}
                  >
                    {item.completed && <Check size={14} strokeWidth={3} />}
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

                <div className="item-actions">
                  <span className={`pill ${item.required ? 'pill-neutral' : 'pill-neutral'}`} style={{ opacity: item.required ? 1 : 0.72 }}>
                    {item.required ? 'Required' : 'Optional'}
                  </span>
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
            ))}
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
