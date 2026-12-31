import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  Stamp,
} from 'lucide-react';
import { AppTab } from '../types';

interface ServicesInfoScreenProps {
  onNavigate: (tab: AppTab) => void;
}

interface ServiceSection {
  id: string;
  title: string;
  subtitle: string;
  turnaround: string;
  documents: string;
  procedure: string[];
  icon: typeof FileCheck2;
  iconStyle?: React.CSSProperties;
}

const SERVICE_SECTIONS: ServiceSection[] = [
  {
    id: 'certified',
    title: 'Certified Translation',
    subtitle: 'Official word-for-word translation with a signed Certificate of Accuracy.',
    turnaround: '1–2 business days',
    documents: 'Birth, Marriage, Passport & Police Records',
    icon: FileCheck2,
    procedure: [
      'Prepare a clear scan or photo of the full original document (front and back).',
      'Translator converts all text, stamps, seals, and handwritten notes accurately.',
      'Receive the completed translation with a signed accuracy statement attached.',
    ],
  },
  {
    id: 'sworn',
    title: 'Sworn / Court Translation',
    subtitle: 'Prepared and stamped by a government- or court-authorized translator.',
    turnaround: '2–4 business days',
    documents: 'Legal Rulings, Civil Certificates & Visas',
    icon: Award,
    iconStyle: { background: 'var(--accent-soft)', color: 'var(--accent)' },
    procedure: [
      'Confirm the destination country requires a sworn translator stamp.',
      'Submit the certified copy so the sworn translator can verify seals and signatures.',
      'Collect the stamped hard copy or authorized digital PDF for official filing.',
    ],
  },
  {
    id: 'notarization',
    title: 'Notarization & Apostille Guidance',
    subtitle: 'Verification steps for international use and embassy submissions.',
    turnaround: '2–5 business days',
    documents: 'International Residency, Spousal & Embassy Packets',
    icon: Stamp,
    iconStyle: { background: 'var(--warning-soft)', color: 'var(--warning)' },
    procedure: [
      'Get the original document apostilled or legalized first (when required).',
      'Have the translator sign the Certificate of Accuracy before a notary public.',
      'Bind the notarized certificate, translation, and original copy together.',
    ],
  },
  {
    id: 'academic',
    title: 'Academic & Credential Translation',
    subtitle: 'Structured translation for university admissions, licensing, and jobs.',
    turnaround: '2–4 business days',
    documents: 'Degrees, Diplomas, Mark Sheets & Transcripts',
    icon: GraduationCap,
    iconStyle: { background: 'rgba(14, 165, 233, 0.14)', color: '#0284c7' },
    procedure: [
      'Gather all semester mark sheets, degree certificate, and grading legend.',
      'Translate course titles and grades verbatim without converting the grading scale.',
      'Combine everything with the accuracy certificate into one submission PDF.',
    ],
  },
];

const GENERAL_STEPS = [
  'Check eligibility and confirm required certification type.',
  'Select your document category and preferred language.',
  'Upload clear PDF, JPG, or PNG scans of the original pages.',
  'Complete the checklist, verify names/dates, and save or download as PDF.',
];

export function ServicesInfoScreen({ onNavigate }: ServicesInfoScreenProps) {
  return (
    <>
      <section className="hero-card" aria-label="Service information overview">
        <div className="hero-top">
          <div>
            <p className="hero-label">Service Directory</p>
            <h2 className="hero-value" style={{ fontSize: 22 }}>
              Translation Services &amp; Procedures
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
            <Briefcase size={20} />
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, opacity: 0.9 }}>
          Explore available public document translation services, typical
          timelines, and clear step-by-step procedures organized by service type.
        </p>
      </section>

      <div className="section-header">
        <h3 className="section-title">Available Translation Services</h3>
        <span className="phase-count">{SERVICE_SECTIONS.length} sections</span>
      </div>

      <div className="list-stack">
        {SERVICE_SECTIONS.map((service) => {
          const Icon = service.icon;
          return (
            <section key={service.id} className="card service-info-card">
              <div className="guide-head">
                <div
                  className="template-icon"
                  style={{ width: 38, height: 38, ...service.iconStyle }}
                >
                  <Icon size={19} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h4 className="card-title">{service.title}</h4>
                  <p className="card-meta" style={{ marginTop: 2 }}>
                    <Clock size={11} />
                    <span>{service.turnaround}</span>
                  </p>
                </div>
              </div>

              <p className="guide-body">{service.subtitle}</p>

              <div className="service-info-meta">
                <strong>Common documents:</strong> {service.documents}
              </div>

              <div className="doc-info-req-block">
                <h5 className="doc-info-req-title">Procedure</h5>
                <ol className="service-proc-list">
                  {service.procedure.map((step, idx) => (
                    <li key={step} className="service-proc-item">
                      <span className="req-step-num" style={{ width: 20, height: 20, fontSize: 11 }}>
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          );
        })}
      </div>

      <section className="card guide-card" aria-label="End-to-end procedure">
        <div className="guide-head">
          <div
            className="template-icon"
            style={{ width: 34, height: 34, background: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <ShieldCheck size={18} />
          </div>
          <h3 className="card-title">How to Get Started in Transcheck</h3>
        </div>
        <ul className="doc-info-req-list">
          {GENERAL_STEPS.map((step) => (
            <li key={step} className="doc-info-req-item">
              <CheckCircle2 size={14} className="doc-info-req-icon" />
              <span>{step}</span>
            </li>
          ))}
        </ul>

        <div className="btn-row" style={{ marginTop: 6 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('guide')}
          >
            Requirements
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('documents')}
          >
            Choose Document
            <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </>
  );
}
