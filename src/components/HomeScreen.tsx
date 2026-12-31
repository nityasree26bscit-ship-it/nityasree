import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileText,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { DocumentChecklist } from '../types';
import { getChecklistStats } from '../utils/storage';

interface HomeScreenProps {
  checklists: DocumentChecklist[];
  onOpenChecklist: (id: string) => void;
  onGoToTemplates: () => void;
}

type StatusFilter = 'All' | 'In Progress' | 'Ready';

export function HomeScreen({
  checklists,
  onOpenChecklist,
  onGoToTemplates,
}: HomeScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('All');

  const overall = useMemo(() => {
    const totalItems = checklists.reduce((sum, c) => sum + c.items.length, 0);
    const doneItems = checklists.reduce(
      (sum, c) => sum + c.items.filter((i) => i.completed).length,
      0
    );
    const readyCount = checklists.filter((c) => getChecklistStats(c).isReady).length;
    const percent = totalItems === 0 ? 0 : Math.round((doneItems / totalItems) * 100);
    return {
      totalItems,
      doneItems,
      readyCount,
      activeCount: checklists.length - readyCount,
      percent,
    };
  }, [checklists]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return checklists
      .filter((c) => {
        const stats = getChecklistStats(c);
        if (filter === 'Ready' && !stats.isReady) return false;
        if (filter === 'In Progress' && stats.isReady) return false;
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.sourceLanguage.toLowerCase().includes(q) ||
          c.targetLanguage.toLowerCase().includes(q) ||
          c.authority.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [checklists, query, filter]);

  return (
    <>
      <section className="hero-card" aria-label="Overall Readiness">
        <div className="hero-top">
          <div>
            <p className="hero-label">Overall Translation Readiness</p>
            <h2 className="hero-value">{overall.percent}%</h2>
          </div>
          <span className="hero-badge">
            {overall.doneItems}/{overall.totalItems} checks
          </span>
        </div>

        <div className="hero-progress-track">
          <div
            className="hero-progress-fill"
            style={{ width: `${overall.percent}%` }}
          />
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">{checklists.length}</div>
            <div className="hero-stat-label">Packets</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{overall.activeCount}</div>
            <div className="hero-stat-label">In Progress</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{overall.readyCount}</div>
            <div className="hero-stat-label">Ready</div>
          </div>
        </div>
      </section>

      <div className="search-box">
        <Search size={17} className="search-icon" />
        <input
          className="search-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search document, language, or authority..."
          aria-label="Search checklists"
        />
        {query && (
          <button
            type="button"
            className="mini-btn"
            style={{ position: 'absolute', right: 8 }}
            onClick={() => setQuery('')}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="chip-row" role="tablist" aria-label="Filter status">
        {(['All', 'In Progress', 'Ready'] as StatusFilter[]).map((status) => (
          <button
            key={status}
            type="button"
            role="tab"
            aria-selected={filter === status}
            className={`chip ${filter === status ? 'active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="section-header">
        <h3 className="section-title">Document Checklists</h3>
        <button type="button" className="text-link" onClick={onGoToTemplates}>
          <Plus size={15} />
          New Packet
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <FileText size={28} />
          <h3>No checklists found</h3>
          <p>
            {checklists.length === 0
              ? 'Start your first public document translation checklist from a template.'
              : 'Try adjusting your search or filter criteria.'}
          </p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 6 }}
            onClick={onGoToTemplates}
          >
            <Plus size={16} />
            Create Checklist
          </button>
        </div>
      ) : (
        <div className="list-stack">
          {filtered.map((checklist) => {
            const stats = getChecklistStats(checklist);
            const isOverdue =
              !stats.isReady &&
              checklist.dueDate &&
              new Date(checklist.dueDate + 'T23:59:59') < new Date();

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
                    <div className="card-meta">
                      <span>
                        {checklist.sourceLanguage} <ArrowRight size={11} style={{ verticalAlign: 'middle' }} />{' '}
                        {checklist.targetLanguage}
                      </span>
                      <span>·</span>
                      <span>{checklist.authority}</span>
                    </div>
                  </div>
                  <span
                    className={`pill ${
                      stats.isReady
                        ? 'pill-ready'
                        : isOverdue
                        ? 'pill-warning'
                        : 'pill-progress'
                    }`}
                  >
                    {stats.isReady && <CheckCircle2 size={11} />}
                    {stats.isReady
                      ? 'Ready'
                      : isOverdue
                      ? 'Due Soon'
                      : `${stats.completed}/${stats.total}`}
                  </span>
                </div>

                <div className="progress-row">
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${stats.isReady ? 'ready' : ''}`}
                      style={{ width: `${stats.percent}%` }}
                    />
                  </div>
                  <span className="progress-label">{stats.percent}%</span>
                </div>

                {checklist.dueDate && (
                  <div className="card-meta" style={{ marginTop: 0 }}>
                    <Calendar size={12} />
                    <span>Target date: {checklist.dueDate}</span>
                    <span>·</span>
                    <span>{checklist.category}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
