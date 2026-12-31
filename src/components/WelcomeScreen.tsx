import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  ShieldCheck,
} from 'lucide-react';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="welcome-screen">
      <div className="welcome-hero">
        <div className="welcome-glow welcome-glow-1" aria-hidden="true" />
        <div className="welcome-glow welcome-glow-2" aria-hidden="true" />

        <div className="welcome-logo-badge">
          <ClipboardCheck size={34} strokeWidth={2.2} />
        </div>

        <span className="welcome-eyebrow">Official Translation Companion</span>
        <h1 className="welcome-title">Transcheck</h1>
        <p className="welcome-subtitle">
          A simple, modern checklist app for preparing, verifying, and certifying
          public document translations with confidence.
        </p>

        <div className="welcome-preview-card" aria-hidden="true">
          <div className="welcome-preview-row">
            <CheckCircle2 size={16} className="welcome-preview-check" />
            <span>Certified source copy verified</span>
          </div>
          <div className="welcome-preview-row">
            <CheckCircle2 size={16} className="welcome-preview-check" />
            <span>Names &amp; seals matched to passport</span>
          </div>
          <div className="welcome-preview-row pending">
            <span className="welcome-preview-dot" />
            <span>Certificate of Accuracy ready</span>
          </div>
        </div>
      </div>

      <div className="welcome-panel">
        <div className="welcome-features">
          <div className="welcome-feature">
            <div className="welcome-feature-icon">
              <FileCheck2 size={19} />
            </div>
            <div>
              <h2 className="welcome-feature-title">4-Phase Checklists</h2>
              <p className="welcome-feature-desc">
                Step-by-step checks from preparation to final submission.
              </p>
            </div>
          </div>

          <div className="welcome-feature">
            <div className="welcome-feature-icon">
              <Globe2 size={19} />
            </div>
            <div>
              <h2 className="welcome-feature-title">7 Ready Templates</h2>
              <p className="welcome-feature-desc">
                Birth, marriage, academic, passport, police &amp; medical records.
              </p>
            </div>
          </div>

          <div className="welcome-feature">
            <div className="welcome-feature-icon">
              <ShieldCheck size={19} />
            </div>
            <div>
              <h2 className="welcome-feature-title">Private &amp; Offline</h2>
              <p className="welcome-feature-desc">
                Saved locally on your device — no account or cloud upload needed.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="welcome-cta"
          onClick={onGetStarted}
        >
          <span>Get Started</span>
          <ArrowRight size={19} strokeWidth={2.4} />
        </button>

        <p className="welcome-footer-note">
          Trusted workflow for visas, embassies, courts &amp; universities.
        </p>
      </div>
    </div>
  );
}
