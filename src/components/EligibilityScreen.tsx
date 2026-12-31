import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { AppTab } from '../types';

interface EligibilityScreenProps {
  onNavigate: (tab: AppTab) => void;
}

interface EligibilityItem {
  id: string;
  title: string;
  description: string;
  required: boolean;
}

const BASIC_REQUIREMENTS = [
  'You must hold an original document or an official certified copy.',
  'The document must be issued by a recognized government office, court, hospital, or school.',
  'Text, stamps, official seals, and signatures must be clear and readable.',
  'Names and dates must match your valid passport or government ID.',
];

const ELIGIBILITY_CHECKS: EligibilityItem[] = [
  {
    id: 'copy',
    title: 'I have a clear original or certified copy',
    description: 'Front and back pages are complete with no cropped edges.',
    required: true,
  },
  {
    id: 'issuer',
    title: 'The document is officially issued',
    description: 'Issued by a government agency, university, court, or hospital.',
    required: true,
  },
  {
    id: 'legible',
    title: 'All stamps, seals & signatures are readable',
    description: 'No blurred ink, torn corners, or covered text.',
    required: true,
  },
  {
    id: 'identity',
    title: 'Names & birth date match my official ID',
    description: 'Spelling matches your passport or national identity card.',
    required: true,
  },
  {
    id: 'valid',
    title: 'The document is still valid (if time-sensitive)',
    description: 'For example, police checks are usually valid for 3–6 months.',
    required: false,
  },
];

export function EligibilityScreen({ onNavigate }: EligibilityScreenProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => setChecked({});

  const status = useMemo(() => {
    const requiredItems = ELIGIBILITY_CHECKS.filter((i) => i.required);
    const requiredMet = requiredItems.filter((i) => checked[i.id]).length;
    const totalMet = ELIGIBILITY_CHECKS.filter((i) => checked[i.id]).length;
    const isEligible = requiredMet === requiredItems.length;
    const missing = requiredItems.filter((i) => !checked[i.id]);
    return {
      requiredTotal: requiredItems.length,
      requiredMet,
      totalMet,
      total: ELIGIBILITY_CHECKS.length,
      isEligible,
      missing,
    };
  }, [checked]);

  return (
    <>
      <section className="card">
        <div className="doc-info-header" style={{ marginBottom: 10 }}>
          <div className="doc-info-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="doc-info-title" style={{ fontSize: 16 }}>
              Translation Eligibility Check
            </h2>
            <p className="doc-info-sub">
              Confirm your document meets basic rules before translating
            </p>
          </div>
        </div>

        <div className="doc-info-req-block">
          <h3 className="doc-info-req-title">Basic Eligibility Requirements</h3>
          <ul className="doc-info-req-list">
            {BASIC_REQUIREMENTS.map((rule) => (
              <li key={rule} className="doc-info-req-item">
                <CheckCircle2 size={14} className="doc-info-req-icon" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`elig-status-card ${
          status.isEligible ? 'eligible' : 'pending'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="elig-status-top">
          {status.isEligible ? (
            <CheckCircle2 size={22} />
          ) : (
            <AlertCircle size={22} />
          )}
          <div>
            <h3 className="elig-status-title">
              {status.isEligible
                ? 'Eligible for Translation'
                : 'Complete Required Checks'}
            </h3>
            <p className="elig-status-sub">
              {status.isEligible
                ? 'Your document meets all basic requirements to begin.'
                : `${status.requiredMet} of ${status.requiredTotal} required criteria confirmed.`}
            </p>
          </div>
        </div>

        {status.isEligible ? (
          <button
            type="button"
            className="btn elig-cta-ready"
            onClick={() => onNavigate('documents')}
          >
            <span>Start Document Checklist</span>
            <ArrowRight size={16} />
          </button>
        ) : null}
      </section>

      <section className="phase-block" aria-label="Interactive eligibility checks">
        <div className="phase-header">
          <h3 className="phase-title">Quick Self-Check</h3>
          <span className="phase-count">
            {status.totalMet}/{status.total}
          </span>
        </div>

        {ELIGIBILITY_CHECKS.map((item) => {
          const isChecked = Boolean(checked[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              className={`item-card elig-check-card ${isChecked ? 'completed' : ''}`}
              onClick={() => toggle(item.id)}
              aria-pressed={isChecked}
            >
              <div className="item-row">
                <span className={`check-btn ${isChecked ? 'checked' : ''}`}>
                  {isChecked && <Check size={14} strokeWidth={3} />}
                </span>
                <div className="item-body" style={{ textAlign: 'left' }}>
                  <p className="item-title" style={{ textDecoration: 'none', color: 'var(--text)' }}>
                    {item.title}
                  </p>
                  <p className="item-desc">{item.description}</p>
                </div>
                <span className="pill pill-neutral">
                  {item.required ? 'Required' : 'Optional'}
                </span>
              </div>
            </button>
          );
        })}
      </section>

      <div className="btn-row">
        <button type="button" className="btn btn-secondary" onClick={reset}>
          <RotateCcw size={15} />
          Reset Check
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('documents')}
        >
          View Documents
          <ArrowRight size={15} />
        </button>
      </div>
    </>
  );
}
