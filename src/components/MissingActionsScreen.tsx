import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ListChecks,
} from 'lucide-react';
import { ChecklistItem, DocumentChecklist } from '../types';
import { getItemStatus } from '../utils/storage';

interface MissingActionsScreenProps {
  checklists: DocumentChecklist[];
  onMarkItemDone: (checklistId: string, itemId: string) => void;
  onOpenChecklist: (checklistId: string) => void;
}

interface MissingActionEntry {
  checklistId: string;
  checklistTitle: string;
  item: ChecklistItem;
  status: 'missing' | 'pending';
  instruction: string;
}

function getSimpleInstruction(item: ChecklistItem): string {
  const t = item.title.toLowerCase();
  if (t.includes('passport') || t.includes('spelling')) {
    return 'Compare every letter of your name and birth date with your passport bio-data page.';
  }
  if (t.includes('apostille') || t.includes('legaliz')) {
    return 'Ask the receiving office if an apostille is needed on the original before translating.';
  }
  if (t.includes('certificate of accuracy') || t.includes('accuracy')) {
    return 'Ask your translator for a signed Certificate of Accuracy with their name, contact info, and date.';
  }
  if (t.includes('notariz')) {
    return 'Visit a notary so they can witness and stamp the translator’s signature.';
  }
  if (t.includes('seal') || t.includes('stamp') || t.includes('margin')) {
    return 'Make sure every visible stamp, seal, and handwritten note is translated in full.';
  }
  if (t.includes('date')) {
    return 'Write dates in full words (for example, “14 August 2026”) so day and month are clear.';
  }
  if (t.includes('pdf') || t.includes('backup') || t.includes('format')) {
    return 'Save a clear PDF copy of the document and check the portal’s file size limit.';
  }
  if (item.phase === 'Preparation') {
    return 'Collect a clear, complete copy of the original document (front and back).';
  }
  if (item.phase === 'Translation') {
    return 'Have a qualified translator complete this word-for-word without skipping any text.';
  }
  if (item.phase === 'Certification') {
    return 'Attach the signed translator certification before submitting the packet.';
  }
  return 'Double-check your final packet order and keep one copy for your own records.';
}

export function MissingActionsScreen({
  checklists,
  onMarkItemDone,
  onOpenChecklist,
}: MissingActionsScreenProps) {
  const entries = useMemo<MissingActionEntry[]>(() => {
    const list: MissingActionEntry[] = [];
    checklists.forEach((checklist) => {
      checklist.items.forEach((item) => {
        const status = getItemStatus(item);
        if (status === 'missing' || (status === 'pending' && item.required)) {
          list.push({
            checklistId: checklist.id,
            checklistTitle: checklist.title,
            item,
            status,
            instruction: getSimpleInstruction(item),
          });
        }
      });
    });
    return list.sort((a, b) => {
      if (a.status === 'missing' && b.status !== 'missing') return -1;
      if (a.status !== 'missing' && b.status === 'missing') return 1;
      return 0;
    });
  }, [checklists]);

  const missingCount = entries.filter((e) => e.status === 'missing').length;
  const pendingCount = entries.filter((e) => e.status === 'pending').length;

  return (
    <>
      <section className="card">
        <div className="doc-info-header">
          <div
            className="doc-info-icon"
            style={{
              background:
                entries.length === 0 ? 'var(--accent-soft)' : 'var(--warning-soft)',
              color: entries.length === 0 ? 'var(--accent)' : 'var(--warning)',
            }}
          >
            {entries.length === 0 ? (
              <CheckCircle2 size={20} />
            ) : (
              <ListChecks size={20} />
            )}
          </div>
          <div>
            <h2 className="doc-info-title" style={{ fontSize: 16 }}>
              Missing Actions
            </h2>
            <p className="doc-info-sub">
              Incomplete required items with simple next steps
            </p>
          </div>
        </div>

        <div className="status-summary-row">
          <div className="status-summary-pill missing">
            <span className="status-summary-num">{missingCount}</span>
            <span>Flagged Missing</span>
          </div>
          <div className="status-summary-pill pending">
            <span className="status-summary-num">{pendingCount}</span>
            <span>Pending Required</span>
          </div>
          <div className="status-summary-pill completed">
            <span className="status-summary-num">{entries.length}</span>
            <span>Total Actions</span>
          </div>
        </div>
      </section>

      {entries.length === 0 ? (
        <div className="card empty-state">
          <CheckCircle2 size={32} color="var(--accent)" />
          <h3>All Caught Up!</h3>
          <p>
            Every required document and checklist item across your packets is completed.
          </p>
        </div>
      ) : (
        <div className="list-stack">
          {entries.map((entry) => (
            <div
              key={`${entry.checklistId}_${entry.item.id}`}
              className={`item-card ${
                entry.status === 'missing' ? 'missing' : ''
              }`}
            >
              <div className="card-top" style={{ alignItems: 'center' }}>
                <span
                  className={`pill ${
                    entry.status === 'missing' ? 'pill-missing' : 'pill-warning'
                  }`}
                >
                  <AlertTriangle size={11} />
                  {entry.status === 'missing' ? 'Missing' : 'Pending'}
                </span>
                <span className="pill pill-neutral">{entry.item.phase}</span>
              </div>

              <div>
                <p className="item-title">{entry.item.title}</p>
                <p className="card-meta" style={{ marginTop: 2 }}>
                  Packet: <strong>{entry.checklistTitle}</strong>
                </p>
              </div>

              <div className="missing-step-box">
                <strong>Next step:</strong> {entry.instruction}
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
                  Mark Done
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
