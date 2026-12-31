import { useMemo } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { DocumentChecklist } from '../types';
import { PHASES } from '../data/templates';
import { getChecklistStats, getItemStatus } from '../utils/storage';

interface ProgressScreenProps {
  checklists: DocumentChecklist[];
  onOpenChecklist: (checklistId: string) => void;
}

export function ProgressScreen({
  checklists,
  onOpenChecklist,
}: ProgressScreenProps) {
  const overall = useMemo(() => {
    const total = checklists.reduce((sum, c) => sum + c.items.length, 0);
    const completed = checklists.reduce(
      (sum, c) =>
        sum + c.items.filter((i) => getItemStatus(i) === 'completed').length,
      0
    );
    const missing = checklists.reduce(
      (sum, c) =>
        sum + c.items.filter((i) => getItemStatus(i) === 'missing').length,
      0
    );
    const remaining = Math.max(0, total - completed);
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    const byPhase = PHASES.map((phase) => {
      const items = checklists.flatMap((c) =>
        c.items.filter((i) => i.phase === phase)
      );
      const pDone = items.filter((i) => getItemStatus(i) === 'completed').length;
      const pTotal = items.length;
      return {
        phase,
        done: pDone,
        remaining: Math.max(0, pTotal - pDone),
        total: pTotal,
        percent: pTotal === 0 ? 0 : Math.round((pDone / pTotal) * 100),
      };
    });

    return { total, completed, remaining, missing, percent, byPhase };
  }, [checklists]);

  return (
    <>
      <section
        className={`hero-card ${overall.percent === 100 ? 'assess-summary-hero ready' : ''}`}
        aria-label="Overall checklist progress"
      >
        <div className="hero-top">
          <div>
            <p className="hero-label">Overall Completion Progress</p>
            <h2 className="hero-value">{overall.percent}%</h2>
          </div>
          <span className="hero-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            {overall.percent === 100 ? (
              <CheckCircle2 size={13} />
            ) : (
              <TrendingUp size={13} />
            )}
            {overall.percent === 100 ? 'Complete' : 'In Progress'}
          </span>
        </div>

        <div className="hero-progress-track" style={{ height: 10 }}>
          <div
            className="hero-progress-fill"
            style={{ width: `${overall.percent}%` }}
          />
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">{overall.completed}</div>
            <div className="hero-stat-label">Completed</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{overall.remaining}</div>
            <div className="hero-stat-label">Remaining</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{overall.total}</div>
            <div className="hero-stat-label">Total Tasks</div>
          </div>
        </div>
      </section>

      <section className="card form-stack" aria-label="Progress by workflow phase">
        <div className="section-header">
          <h3 className="section-title">Progress by Phase</h3>
        </div>
        {overall.byPhase.map((p) => (
          <div key={p.phase} className="assess-section-row">
            <div className="assess-section-top">
              <span className="assess-section-name">{p.phase}</span>
              <span className="assess-section-score">{p.percent}%</span>
            </div>
            <div className="progress-track" style={{ height: 8 }}>
              <div
                className={`progress-fill ${p.percent === 100 ? 'ready' : ''}`}
                style={{ width: `${p.percent}%` }}
              />
            </div>
            <div className="prog-phase-meta">
              <span>{p.done} completed</span>
              <span>{p.remaining} remaining</span>
            </div>
          </div>
        ))}
      </section>

      <section className="phase-block" aria-label="Progress by document packet">
        <div className="section-header">
          <h3 className="section-title">Document Packets</h3>
          <span className="phase-count">{checklists.length}</span>
        </div>

        {checklists.length === 0 ? (
          <div className="card empty-state">
            <TrendingUp size={28} />
            <h3>No packets to track</h3>
            <p>Create a document checklist to begin tracking your progress.</p>
          </div>
        ) : (
          <div className="list-stack">
            {checklists.map((checklist) => {
              const stats = getChecklistStats(checklist);
              const remaining = Math.max(0, stats.total - stats.completed);

              return (
                <button
                  key={checklist.id}
                  type="button"
                  className="card checklist-card"
                  onClick={() => onOpenChecklist(checklist.id)}
                >
                  <div className="card-top">
                    <div style={{ minWidth: 0 }}>
                      <h4 className="card-title">{checklist.title}</h4>
                      <p className="card-meta" style={{ marginTop: 2 }}>
                        {checklist.sourceLanguage} → {checklist.targetLanguage}
                      </p>
                    </div>
                    <span
                      className={`pill ${
                        stats.isReady ? 'pill-ready' : 'pill-progress'
                      }`}
                    >
                      {stats.percent}%
                    </span>
                  </div>

                  <div className="progress-track" style={{ height: 8 }}>
                    <div
                      className={`progress-fill ${stats.isReady ? 'ready' : ''}`}
                      style={{ width: `${stats.percent}%` }}
                    />
                  </div>

                  <div className="prog-packet-footer">
                    <span>
                      <strong>{stats.completed}</strong> completed ·{' '}
                      <strong>{remaining}</strong> remaining
                    </span>
                    <span className="prog-open-link">
                      Open <ArrowRight size={12} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
