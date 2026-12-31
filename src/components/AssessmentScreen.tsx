import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardCopy,
  RotateCcw,
} from 'lucide-react';
import { AppTab } from '../types';

interface AssessmentScreenProps {
  preferredLanguage: string;
  uploadedCount: number;
  onNavigate: (tab: AppTab) => void;
  onNotify: (message: string) => void;
}

interface AssessmentItem {
  id: string;
  section: string;
  title: string;
  hint: string;
}

const ASSESSMENT_SECTIONS = [
  'Document Readiness',
  'Language & Accuracy',
  'Certification & Verification',
  'Files & Submission',
] as const;

const ASSESSMENT_ITEMS: AssessmentItem[] = [
  {
    id: 'a1',
    section: 'Document Readiness',
    title: 'Original or certified public document available',
    hint: 'Issued by a government office, school, court, or hospital.',
  },
  {
    id: 'a2',
    section: 'Document Readiness',
    title: 'All pages, stamps, seals & signatures are clear',
    hint: 'Both front and back sides are legible and uncropped.',
  },
  {
    id: 'a3',
    section: 'Language & Accuracy',
    title: 'Source and target languages confirmed',
    hint: 'Matches the language required by the receiving office.',
  },
  {
    id: 'a4',
    section: 'Language & Accuracy',
    title: 'Names & birth dates match passport / official ID',
    hint: 'Prevents spelling mismatch rejections.',
  },
  {
    id: 'a5',
    section: 'Certification & Verification',
    title: 'Certified or sworn translation requirement checked',
    hint: 'Confirm whether a notary signature is also needed.',
  },
  {
    id: 'a6',
    section: 'Certification & Verification',
    title: 'Apostille or legalization requirement verified',
    hint: 'Check before translating if sending to another country.',
  },
  {
    id: 'a7',
    section: 'Files & Submission',
    title: 'Digital files prepared in PDF, JPG, or PNG format',
    hint: 'Upload clear scans to keep everything tracked together.',
  },
  {
    id: 'a8',
    section: 'Files & Submission',
    title: 'Submission order & target deadline confirmed',
    hint: 'Certificate of Accuracy, Translation, then Source Copy.',
  },
];

export function AssessmentScreen({
  preferredLanguage,
  uploadedCount,
  onNavigate,
  onNotify,
}: AssessmentScreenProps) {
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);

  const toggle = (id: string) => {
    setConfirmed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAll = () => {
    setConfirmed({});
    setShowSummary(false);
    onNotify('Assessment reset');
  };

  const stats = useMemo(() => {
    const total = ASSESSMENT_ITEMS.length;
    const done = ASSESSMENT_ITEMS.filter((i) => confirmed[i.id]).length;
    const remaining = ASSESSMENT_ITEMS.filter((i) => !confirmed[i.id]);
    const percent = Math.round((done / total) * 100);
    const grade =
      percent === 100
        ? 'Ready to Submit'
        : percent >= 75
        ? 'Almost Ready'
        : 'Needs Attention';

    const bySection = ASSESSMENT_SECTIONS.map((section) => {
      const items = ASSESSMENT_ITEMS.filter((i) => i.section === section);
      const sectionDone = items.filter((i) => confirmed[i.id]).length;
      return {
        section,
        items,
        done: sectionDone,
        total: items.length,
        percent: Math.round((sectionDone / items.length) * 100),
      };
    });

    return { total, done, remaining, percent, grade, bySection };
  }, [confirmed]);

  const handleCopySummary = async () => {
    const lines = [
      'TRANSCHECK — CHECKLIST ASSESSMENT SUMMARY',
      `Status: ${stats.grade} (${stats.percent}%)`,
      `Confirmed: ${stats.done}/${stats.total} requirements`,
      `Preferred Language: ${preferredLanguage}`,
      `Uploaded Files: ${uploadedCount}`,
      '',
      ...stats.bySection.map(
        (s) => `- ${s.section}: ${s.done}/${s.total} (${s.percent}%)`
      ),
      ...(stats.remaining.length > 0
        ? ['', 'Remaining to confirm:', ...stats.remaining.map((r) => `  [ ] ${r.title}`)]
        : ['', 'All assessment requirements confirmed!']),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      onNotify('Assessment summary copied');
    } catch {
      onNotify('Could not copy automatically');
    }
  };

  if (showSummary) {
    const isReady = stats.percent === 100;
    return (
      <>
        <section
          className={`hero-card assess-summary-hero ${isReady ? 'ready' : ''}`}
          aria-label="Assessment Summary"
        >
          <div className="hero-top">
            <div>
              <p className="hero-label">Assessment Summary</p>
              <h2 className="hero-value">{stats.percent}%</h2>
            </div>
            <span className="hero-badge">{stats.grade}</span>
          </div>

          <div className="hero-progress-track">
            <div
              className="hero-progress-fill"
              style={{ width: `${stats.percent}%` }}
            />
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">{stats.done}</div>
              <div className="hero-stat-label">Confirmed</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{stats.remaining.length}</div>
              <div className="hero-stat-label">Remaining</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{uploadedCount}</div>
              <div className="hero-stat-label">Files</div>
            </div>
          </div>
        </section>

        <section className="card form-stack">
          <h3 className="section-title">Section Breakdown</h3>
          {stats.bySection.map((s) => (
            <div key={s.section} className="assess-section-row">
              <div className="assess-section-top">
                <span className="assess-section-name">{s.section}</span>
                <span className="assess-section-score">
                  {s.done}/{s.total}
                </span>
              </div>
              <div className="progress-track">
                <div
                  className={`progress-fill ${s.done === s.total ? 'ready' : ''}`}
                  style={{ width: `${s.percent}%` }}
                />
              </div>
            </div>
          ))}
        </section>

        {stats.remaining.length > 0 ? (
          <section className="card form-stack">
            <div className="guide-head">
              <AlertTriangle size={18} color="var(--warning)" />
              <h3 className="section-title">Still to Confirm</h3>
            </div>
            <ul className="doc-info-req-list">
              {stats.remaining.map((item) => (
                <li key={item.id} className="doc-info-req-item">
                  <AlertTriangle
                    size={13}
                    style={{ color: 'var(--warning)', marginTop: 2, flexShrink: 0 }}
                  />
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="elig-status-card eligible">
            <div className="elig-status-top">
              <CheckCircle2 size={22} />
              <div>
                <h3 className="elig-status-title">All Requirements Confirmed</h3>
                <p className="elig-status-sub">
                  Your {preferredLanguage} translation packet is ready for submission.
                </p>
              </div>
            </div>
          </section>
        )}

        <div className="btn-row">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowSummary(false)}
          >
            Edit Assessment
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCopySummary}
          >
            <ClipboardCopy size={15} />
            Copy Summary
          </button>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={() => onNavigate('checklist')}
        >
          Go to Checklists
          <ArrowRight size={15} />
        </button>
      </>
    );
  }

  return (
    <>
      <section className="card">
        <div className="doc-info-header">
          <div className="doc-info-icon">
            <ClipboardCheck size={20} />
          </div>
          <div style={{ flex: 1 }}>
            <h2 className="doc-info-title" style={{ fontSize: 16 }}>
              Checklist Assessment
            </h2>
            <p className="doc-info-sub">
              Confirm each requirement to view your readiness summary
            </p>
          </div>
          <span className={`pill ${stats.percent === 100 ? 'pill-ready' : 'pill-progress'}`}>
            {stats.percent}%
          </span>
        </div>

        <div className="progress-track" style={{ marginTop: 12, height: 8 }}>
          <div
            className={`progress-fill ${stats.percent === 100 ? 'ready' : ''}`}
            style={{ width: `${stats.percent}%` }}
          />
        </div>
        <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>
          {stats.done} of {stats.total} requirements confirmed
        </p>
      </section>

      {stats.bySection.map((group) => (
        <section key={group.section} className="phase-block">
          <div className="phase-header">
            <h3 className="phase-title">{group.section}</h3>
            <span className="phase-count">
              {group.done}/{group.total}
            </span>
          </div>

          {group.items.map((item) => {
            const isConfirmed = Boolean(confirmed[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className={`item-card elig-check-card ${
                  isConfirmed ? 'completed' : ''
                }`}
                onClick={() => toggle(item.id)}
                aria-pressed={isConfirmed}
              >
                <div className="item-row">
                  <span className={`check-btn ${isConfirmed ? 'checked' : ''}`}>
                    {isConfirmed && <Check size={14} strokeWidth={3} />}
                  </span>
                  <div className="item-body" style={{ textAlign: 'left' }}>
                    <p
                      className="item-title"
                      style={{ textDecoration: 'none', color: 'var(--text)' }}
                    >
                      {item.title}
                    </p>
                    <p className="item-desc">{item.hint}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      ))}

      <div className="btn-row">
        <button type="button" className="btn btn-secondary" onClick={resetAll}>
          <RotateCcw size={15} />
          Reset
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowSummary(true)}
        >
          View Summary
          <ArrowRight size={15} />
        </button>
      </div>
    </>
  );
}
