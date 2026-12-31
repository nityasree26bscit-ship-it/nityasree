import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  Clock,
  RotateCcw,
  X,
} from 'lucide-react';
import { DocumentChecklist } from '../types';
import { getChecklistStats, getItemStatus } from '../utils/storage';

export interface NotificationItem {
  id: string;
  checklistId: string;
  checklistTitle: string;
  type: 'missing' | 'overdue' | 'pending';
  title: string;
  message: string;
  tag: string;
}

export function buildNotifications(
  checklists: DocumentChecklist[]
): NotificationItem[] {
  const list: NotificationItem[] = [];

  checklists.forEach((checklist) => {
    const stats = getChecklistStats(checklist);

    // Due date / overdue reminder
    if (!stats.isReady && checklist.dueDate) {
      const due = new Date(checklist.dueDate + 'T23:59:59');
      const diffDays = Math.ceil((due.getTime() - Date.now()) / 86400000);
      if (diffDays <= 7) {
        list.push({
          id: `due_${checklist.id}`,
          checklistId: checklist.id,
          checklistTitle: checklist.title,
          type: 'overdue',
          title:
            diffDays < 0
              ? `Deadline passed for ${checklist.title}`
              : diffDays === 0
              ? `${checklist.title} is due today`
              : `${checklist.title} due in ${diffDays} day${diffDays === 1 ? '' : 's'}`,
          message: `${stats.completed} of ${stats.total} checks completed. Please finish the remaining required items soon.`,
          tag: diffDays < 0 ? 'Overdue' : 'Due Soon',
        });
      }
    }

    // Missing item reminders
    checklist.items.forEach((item) => {
      const status = getItemStatus(item);
      if (status === 'missing') {
        list.push({
          id: `miss_${checklist.id}_${item.id}`,
          checklistId: checklist.id,
          checklistTitle: checklist.title,
          type: 'missing',
          title: `Missing: ${item.title}`,
          message: `Reminder: This item in "${checklist.title}" is marked missing. Upload or confirm it to continue.`,
          tag: 'Missing',
        });
      } else if (status === 'pending' && item.required) {
        list.push({
          id: `pend_${checklist.id}_${item.id}`,
          checklistId: checklist.id,
          checklistTitle: checklist.title,
          type: 'pending',
          title: `Pending: ${item.title}`,
          message: `Reminder: Complete this required ${item.phase.toLowerCase()} step in "${checklist.title}".`,
          tag: 'Pending',
        });
      }
    });
  });

  const rank: Record<NotificationItem['type'], number> = {
    missing: 0,
    overdue: 1,
    pending: 2,
  };
  return list.sort((a, b) => rank[a.type] - rank[b.type]);
}

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  dismissedIds: string[];
  onDismiss: (id: string) => void;
  onDismissAll: () => void;
  onRestoreAll: () => void;
  onOpenChecklist: (checklistId: string) => void;
}

export function NotificationsScreen({
  notifications,
  dismissedIds,
  onDismiss,
  onDismissAll,
  onRestoreAll,
  onOpenChecklist,
}: NotificationsScreenProps) {
  const active = useMemo(
    () => notifications.filter((n) => !dismissedIds.includes(n.id)),
    [notifications, dismissedIds]
  );

  const missingCount = active.filter((n) => n.type === 'missing').length;
  const dueCount = active.filter((n) => n.type === 'overdue').length;
  const pendingCount = active.filter((n) => n.type === 'pending').length;

  return (
    <>
      <section className="card">
        <div className="doc-info-header">
          <div className="doc-info-icon">
            <Bell size={20} />
          </div>
          <div style={{ flex: 1 }}>
            <h2 className="doc-info-title" style={{ fontSize: 16 }}>
              Reminders &amp; Notifications
            </h2>
            <p className="doc-info-sub">
              Alerts for pending activities and incomplete requirements
            </p>
          </div>
          {active.length > 0 && (
            <button
              type="button"
              className="text-link"
              onClick={onDismissAll}
              style={{ fontSize: 12 }}
            >
              Clear All
            </button>
          )}
        </div>

        <div className="status-summary-row">
          <div className="status-summary-pill missing">
            <span className="status-summary-num">{missingCount}</span>
            <span>Missing</span>
          </div>
          <div className="status-summary-pill prio-summary-medium">
            <span className="status-summary-num">{dueCount}</span>
            <span>Due Soon</span>
          </div>
          <div className="status-summary-pill prio-summary-low">
            <span className="status-summary-num">{pendingCount}</span>
            <span>Pending</span>
          </div>
        </div>
      </section>

      {active.length === 0 ? (
        <div className="card empty-state">
          <CheckCircle2 size={32} color="var(--accent)" />
          <h3>No Active Reminders</h3>
          <p>
            You are all caught up on your pending checklist activities and required documents.
          </p>
          {dismissedIds.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              style={{ marginTop: 8 }}
              onClick={onRestoreAll}
            >
              <RotateCcw size={15} />
              Show Dismissed Reminders
            </button>
          )}
        </div>
      ) : (
        <div className="list-stack">
          {active.map((note) => {
            const Icon =
              note.type === 'missing'
                ? AlertTriangle
                : note.type === 'overdue'
                ? CalendarClock
                : Clock;

            return (
              <div
                key={note.id}
                className={`card notif-card notif-${note.type}`}
              >
                <div className="notif-top">
                  <div className={`notif-icon notif-icon-${note.type}`}>
                    <Icon size={17} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="notif-head-row">
                      <span
                        className={`pill ${
                          note.type === 'missing'
                            ? 'pill-missing'
                            : note.type === 'overdue'
                            ? 'pill-warning'
                            : 'pill-progress'
                        }`}
                      >
                        {note.tag}
                      </span>
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => onDismiss(note.id)}
                        aria-label={`Dismiss reminder ${note.title}`}
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <h3 className="notif-title">{note.title}</h3>
                    <p className="notif-message">{note.message}</p>
                  </div>
                </div>

                <div className="notif-footer">
                  <span className="notif-packet">{note.checklistTitle}</span>
                  <button
                    type="button"
                    className="text-link"
                    style={{ fontSize: 12.5 }}
                    onClick={() => onOpenChecklist(note.checklistId)}
                  >
                    Open Packet
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {active.length > 0 && dismissedIds.length > 0 && (
        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={onRestoreAll}
        >
          <RotateCcw size={15} />
          Restore {dismissedIds.length} Dismissed Reminder
          {dismissedIds.length === 1 ? '' : 's'}
        </button>
      )}
    </>
  );
}
