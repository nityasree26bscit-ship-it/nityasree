import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Stamp,
} from 'lucide-react';

export function GuideScreen() {
  return (
    <>
      <section className="hero-card" aria-label="Translation requirements overview">
        <div className="hero-top">
          <div>
            <p className="hero-label">Simple Guide</p>
            <h2 className="hero-value" style={{ fontSize: 22 }}>
              Translation Requirements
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
            <ShieldCheck size={20} />
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, opacity: 0.9 }}>
          Clear rules on certified translations, verification steps, and how to
          prepare your public documents so they are accepted on the first try.
        </p>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34 }}>
            <FileCheck2 size={18} />
          </div>
          <h3 className="card-title">Certified Translation Requirements</h3>
        </div>
        <p className="guide-body">
          A <strong>certified translation</strong> is a complete, word-for-word
          translation signed by a qualified translator who confirms it is accurate.
        </p>
        <ul className="guide-list">
          <li>Translate every visible word, including headings, stamps, seals, and notes.</li>
          <li>Keep all names, dates, and document numbers exact and unchanged.</li>
          <li>Attach a signed <strong>Certificate of Accuracy</strong> on top of the translation.</li>
          <li>Include the translator’s full name, phone or email, signature, and date.</li>
        </ul>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34 }}>
            <Award size={18} />
          </div>
          <h3 className="card-title">Certified vs. Sworn vs. Notarized</h3>
        </div>
        <div className="req-compare-list">
          <div className="req-compare-item">
            <h4 className="req-compare-title">Certified Translation</h4>
            <p className="req-compare-desc">
              Comes with a signed statement confirming the translation is true and complete. Accepted by most embassies, schools, and immigration offices.
            </p>
          </div>
          <div className="req-compare-item">
            <h4 className="req-compare-title">Sworn Translation</h4>
            <p className="req-compare-desc">
              Done and stamped by a government- or court-approved translator. Often needed in European and Latin American countries.
            </p>
          </div>
          <div className="req-compare-item">
            <h4 className="req-compare-title">Notarized Translation</h4>
            <p className="req-compare-desc">
              A notary watches the translator sign the accuracy certificate to verify their identity (the notary does not check the language itself).
            </p>
          </div>
        </div>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34 }}>
            <Stamp size={18} />
          </div>
          <h3 className="card-title">Verification &amp; Legalization Steps</h3>
        </div>
        <p className="guide-body">
          Follow this simple order to avoid repeating fees or paperwork:
        </p>
        <div className="req-steps">
          <div className="req-step">
            <span className="req-step-num">1</span>
            <div>
              <strong>Prepare the Original:</strong> Get an official, clear copy from the issuing office.
            </div>
          </div>
          <div className="req-step">
            <span className="req-step-num">2</span>
            <div>
              <strong>Apostille / Legalization (If Needed):</strong> Check if the receiving country wants an apostille on the original first.
            </div>
          </div>
          <div className="req-step">
            <span className="req-step-num">3</span>
            <div>
              <strong>Translate &amp; Certify:</strong> Have a qualified translator translate the document (and apostille page, if required).
            </div>
          </div>
          <div className="req-step">
            <span className="req-step-num">4</span>
            <div>
              <strong>Final Verification:</strong> Confirm QR codes, seals, and translator signature are readable before submitting.
            </div>
          </div>
        </div>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div
            className="template-icon"
            style={{
              width: 34,
              height: 34,
              background: 'var(--warning-soft)',
              color: 'var(--warning)',
            }}
          >
            <AlertTriangle size={18} />
          </div>
          <h3 className="card-title">Common Mistakes to Avoid</h3>
        </div>
        <ul className="guide-list">
          <li>Spelling names differently from your passport bio-data page.</li>
          <li>Skipping reverse-side stamps, seals, or handwritten remarks.</li>
          <li>Using unclear number dates (write “04 March 2026” instead of “04/03/26”).</li>
          <li>Missing translator contact details, signature, or date on the certificate.</li>
          <li>Submitting a short summary when a full word-for-word translation is required.</li>
        </ul>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div
            className="template-icon"
            style={{
              width: 34,
              height: 34,
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            <CheckCircle2 size={18} />
          </div>
          <h3 className="card-title">Recommended Packet Order</h3>
        </div>
        <div className="req-order-row">
          <span className="pill pill-progress">1. Certificate</span>
          <ArrowRight size={13} color="var(--text-muted)" />
          <span className="pill pill-progress">2. Translation</span>
          <ArrowRight size={13} color="var(--text-muted)" />
          <span className="pill pill-neutral">3. Original Copy</span>
        </div>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <BookOpen size={16} color="var(--text-muted)" />
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
            Rules can differ by country and authority. Always confirm final
            requirements with the receiving office before filing.
          </p>
        </div>
      </section>
    </>
  );
}
