import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FolderCheck,
  Languages,
  Send,
  ShieldCheck,
  UploadCloud,
} from 'lucide-react';
import { AppTab } from '../types';

interface ProcessGuideScreenProps {
  onNavigate: (tab: AppTab) => void;
}

const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Choose Your Document',
    description:
      'Pick the public document you need to translate (such as Birth, Marriage, or Educational certificates).',
    icon: FileSearch,
    iconBg: 'var(--primary-soft)',
    iconColor: 'var(--primary)',
  },
  {
    step: 2,
    title: 'Check Basic Eligibility',
    description:
      'Make sure you have a clear original or certified copy with readable stamps, seals, and matching ID details.',
    icon: ShieldCheck,
    iconBg: 'rgba(14, 165, 233, 0.14)',
    iconColor: '#0284c7',
  },
  {
    step: 3,
    title: 'Select Languages',
    description:
      'Confirm the source language of the original document and the target language required by the office.',
    icon: Languages,
    iconBg: 'var(--accent-soft)',
    iconColor: 'var(--accent)',
  },
  {
    step: 4,
    title: 'Upload Clear Scans',
    description:
      'Upload PDF, JPG, or PNG scans of both front and back pages without cropping corners or seals.',
    icon: UploadCloud,
    iconBg: 'var(--primary-soft)',
    iconColor: 'var(--primary)',
  },
  {
    step: 5,
    title: 'Translate & Certify',
    description:
      'Have a qualified translator complete a word-for-word translation and attach a signed Certificate of Accuracy.',
    icon: Award,
    iconBg: 'var(--warning-soft)',
    iconColor: 'var(--warning)',
  },
  {
    step: 6,
    title: 'Review, Save & Submit',
    description:
      'Verify spelling and dates, download your checklist as a PDF, and submit: Certificate → Translation → Original Copy.',
    icon: Send,
    iconBg: 'var(--accent-soft)',
    iconColor: 'var(--accent)',
  },
];

export function ProcessGuideScreen({ onNavigate }: ProcessGuideScreenProps) {
  return (
    <>
      <section className="hero-card" aria-label="Process guide overview">
        <div className="hero-top">
          <div>
            <p className="hero-label">Easy Walkthrough</p>
            <h2 className="hero-value" style={{ fontSize: 22 }}>
              Translation Process Guide
            </h2>
          </div>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.16)',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            <ClipboardCheck size={20} />
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, opacity: 0.9 }}>
          Follow these 6 simple steps to prepare, translate, certify, and submit
          your public documents smoothly.
        </p>
      </section>

      <section className="process-timeline" aria-label="Six step translation process">
        {PROCESS_STEPS.map((item, idx) => {
          const Icon = item.icon;
          const isLast = idx === PROCESS_STEPS.length - 1;
          return (
            <div key={item.step} className="process-step-row">
              <div className="process-rail">
                <div
                  className="process-icon-circle"
                  style={{ background: item.iconBg, color: item.iconColor }}
                >
                  <Icon size={20} />
                </div>
                {!isLast && <span className="process-connector" aria-hidden="true" />}
              </div>

              <div className="card process-step-card">
                <div className="card-top" style={{ alignItems: 'center' }}>
                  <span className="pill pill-progress">Step {item.step}</span>
                  <CheckCircle2 size={15} color="var(--border-strong)" />
                </div>
                <h3 className="card-title" style={{ marginTop: 6 }}>
                  {item.title}
                </h3>
                <p className="guide-body" style={{ marginTop: 4 }}>
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div
            className="template-icon"
            style={{ width: 34, height: 34, background: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <FolderCheck size={18} />
          </div>
          <h3 className="card-title">Ready to Begin?</h3>
        </div>
        <p className="guide-body">
          Start by picking your document category or checking basic eligibility first.
        </p>
        <div className="btn-row" style={{ marginTop: 4 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('eligibility')}
          >
            Check Eligibility
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('documents')}
          >
            Start Checklist
            <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </>
  );
}
