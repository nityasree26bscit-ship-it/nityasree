import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  BookmarkCheck,
  Briefcase,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Flag,
  FolderOpen,
  Globe2,
  Plus,
  Route,
  Search,
  ShieldCheck,
  UploadCloud,
  User,
  X,
} from 'lucide-react';
import { AppTab, DocumentChecklist, UserProfile } from '../types';
import { getChecklistStats, getItemStatus } from '../utils/storage';

interface HomeScreenProps {
  user: UserProfile;
  checklists: DocumentChecklist[];
  preferredLanguage: string;
  savedCount: number;
  mode?: 'dashboard' | 'checklist';
  onOpenChecklist: (id: string) => void;
  onNavigate: (tab: AppTab) => void;
}

type StatusFilter = 'All' | 'In Progress' | 'Ready';

export function HomeScreen({
  user,
  checklists,
  preferredLanguage,
  savedCount,
  mode = 'dashboard',
  onOpenChecklist,
  onNavigate,
}: HomeScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('All');

  const firstName = user.name.trim().split(/\s+/)[0] || user.name;
  const isDashboard = mode === 'dashboard';

  const overall = useMemo(() => {
    const totalItems = checklists.reduce((sum, c) => sum + c.items.length, 0);
    const doneItems = checklists.reduce(
      (sum, c) => sum + c.items.filter((i) => i.completed).length,
      0
    );
    const readyCount = checklists.filter((c) => getChecklistStats(c).isReady).length;
    const missingActionsCount = checklists.reduce(
      (sum, c) =>
        sum +
        c.items.filter((i) => {
          const s = getItemStatus(i);
          return s === 'missing' || (s === 'pending' && i.required);
        }).length,
      0
    );
    const highPriorityCount = checklists.reduce(
      (sum, c) =>
        sum +
        c.items.filter((i) => {
          const s = getItemStatus(i);
          if (s === 'completed') return false;
          return (
            s === 'missing' ||
            (i.required && (i.phase === 'Preparation' || i.phase === 'Certification'))
          );
        }).length,
      0
    );
    const percent = totalItems === 0 ? 0 : Math.round((doneItems / totalItems) * 100);
    return {
      totalItems,
      doneItems,
      readyCount,
      missingActionsCount,
      highPriorityCount,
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

  const visibleList = isDashboard ? filtered.slice(0, 3) : filtered;

  return (
    <>
      {isDashboard && (
        <section className="dashboard-welcome" aria-label="Welcome message">
          <div>
            <p className="dashboard-greeting-eyebrow">Welcome back</p>
            <h2 className="dashboard-greeting-title">Hello, {firstName}!</h2>
            <p className="dashboard-greeting-sub">
              Track and prepare your public document translations with ease.
            </p>
          </div>
          <button
            type="button"
            className="dashboard-avatar-btn"
            onClick={() => onNavigate('profile')}
            aria-label="Open profile"
          >
            <User size={19} />
          </button>
        </section>
      )}

      <section
        className="hero-card hero-card-clickable"
        aria-label="Overall Readiness"
        role="button"
        tabIndex={0}
        onClick={() => onNavigate('progress')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onNavigate('progress');
          }
        }}
      >
        <div className="hero-top">
          <div>
            <p className="hero-label">Overall Translation Readiness</p>
            <h2 className="hero-value">{overall.percent}%</h2>
          </div>
          <span className="hero-badge">
            {overall.doneItems} done · {overall.totalItems - overall.doneItems} left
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
            <div className="hero-stat-num">{overall.doneItems}</div>
            <div className="hero-stat-label">Completed</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">
              {Math.max(0, overall.totalItems - overall.doneItems)}
            </div>
            <div className="hero-stat-label">Remaining</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{overall.readyCount}</div>
            <div className="hero-stat-label">Ready Packets</div>
          </div>
        </div>
        <div className="hero-footer-link">
          <span>View detailed progress tracking</span>
          <ArrowRight size={13} />
        </div>
      </section>

      {isDashboard && (
        <section aria-label="Available services">
          <div className="section-header" style={{ marginBottom: 10 }}>
            <h3 className="section-title">Available Services</h3>
          </div>
          <div className="services-grid">
            <button
              type="button"
              className="service-card"
              onClick={() => onNavigate('checklist')}
            >
              <div className="service-icon">
                <ClipboardList size={20} />
              </div>
              <span className="service-title">Checklist</span>
              <span className="service-sub">
                {checklists.length} active packets
              </span>
            </button>

            <button
              type="button"
              className="service-card"
              onClick={() => onNavigate('documents')}
            >
              <div className="service-icon service-icon-teal">
                <FolderOpen size={20} />
              </div>
              <span className="service-title">Documents</span>
              <span className="service-sub">
                7 ready templates
              </span>
            </button>

            <button
              type="button"
              className="service-card"
              onClick={() => onNavigate('language')}
            >
              <div className="service-icon service-icon-sky">
                <Globe2 size={20} />
              </div>
              <span className="service-title">Languages</span>
              <span className="service-sub">
                {preferredLanguage} selected
              </span>
            </button>

            <button
              type="button"
              className="service-card"
              onClick={() => onNavigate('eligibility')}
            >
              <div className="service-icon service-icon-slate">
                <ShieldCheck size={20} />
              </div>
              <span className="service-title">Eligibility Check</span>
              <span className="service-sub">
                Basic requirements check
              </span>
            </button>
          </div>
          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('guide')}
          >
            <div className="req-banner-icon">
              <BookOpen size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Translation Requirements</span>
              <span className="req-banner-sub">
                Certified translation, verification &amp; apostille rules
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>

          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('upload')}
          >
            <div
              className="req-banner-icon"
              style={{ background: 'var(--accent)' }}
            >
              <UploadCloud size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Upload Documents</span>
              <span className="req-banner-sub">
                Add PDF, JPG, or PNG files &amp; view file names
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>

          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('assessment')}
          >
            <div
              className="req-banner-icon"
              style={{ background: '#1d4ed8' }}
            >
              <ClipboardCheck size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Checklist Assessment</span>
              <span className="req-banner-sub">
                Confirm requirements &amp; view your summary
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>

          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('missing')}
          >
            <div
              className="req-banner-icon"
              style={{
                background:
                  overall.missingActionsCount > 0 ? '#b45309' : 'var(--accent)',
              }}
            >
              <AlertTriangle size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Missing Actions</span>
              <span className="req-banner-sub">
                {overall.missingActionsCount > 0
                  ? `${overall.missingActionsCount} incomplete requirement${
                      overall.missingActionsCount === 1 ? '' : 's'
                    } with steps`
                  : 'All required actions completed'}
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>

          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('priority')}
          >
            <div
              className="req-banner-icon"
              style={{
                background:
                  overall.highPriorityCount > 0 ? '#b91c1c' : 'var(--primary)',
              }}
            >
              <Flag size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Priority Checklist</span>
              <span className="req-banner-sub">
                {overall.highPriorityCount > 0
                  ? `${overall.highPriorityCount} high priority action${
                      overall.highPriorityCount === 1 ? '' : 's'
                    } to do first`
                  : 'High, Medium & Low follow-up list'}
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>

          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('saved')}
          >
            <div
              className="req-banner-icon"
              style={{ background: '#0f4c81' }}
            >
              <BookmarkCheck size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Saved Checklists</span>
              <span className="req-banner-sub">
                {savedCount > 0
                  ? `${savedCount} saved checklist${
                      savedCount === 1 ? '' : 's'
                    } ready to view`
                  : 'Save completed or pending checklists'}
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>

          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('services')}
          >
            <div
              className="req-banner-icon"
              style={{ background: '#0d9488' }}
            >
              <Briefcase size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Service Information</span>
              <span className="req-banner-sub">
                Translation services &amp; step-by-step procedures
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>

          <button
            type="button"
            className="req-banner-link"
            onClick={() => onNavigate('process')}
          >
            <div
              className="req-banner-icon"
              style={{ background: '#1e40af' }}
            >
              <Route size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="req-banner-title">Process Guide</span>
              <span className="req-banner-sub">
                6 simple steps from start to final submission
              </span>
            </div>
            <ArrowRight size={16} color="var(--primary)" />
          </button>
        </section>
      )}

      {!isDashboard && (
        <>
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
        </>
      )}

      <div className="section-header">
        <h3 className="section-title">
          {isDashboard ? 'Recent Checklists' : 'All Checklists'}
        </h3>
        {isDashboard ? (
          <button
            type="button"
            className="text-link"
            onClick={() => onNavigate('checklist')}
          >
            View All
            <ArrowRight size={14} />
          </button>
        ) : (
          <button
            type="button"
            className="text-link"
            onClick={() => onNavigate('documents')}
          >
            <Plus size={15} />
            New Packet
          </button>
        )}
      </div>

      {visibleList.length === 0 ? (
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
            onClick={() => onNavigate('documents')}
          >
            <Plus size={16} />
            Create Checklist
          </button>
        </div>
      ) : (
        <div className="list-stack">
          {visibleList.map((checklist) => {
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
                        {checklist.sourceLanguage}{' '}
                        <ArrowRight size={11} style={{ verticalAlign: 'middle' }} />{' '}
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
