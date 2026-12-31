import { AlertTriangle, Award, BookOpen, CheckCircle2, Stamp } from 'lucide-react';

export function GuideScreen() {
  return (
    <>
      <div className="section-header">
        <h2 className="section-title" style={{ fontSize: 15 }}>
          Official Translation Reference
        </h2>
      </div>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34 }}>
            <Award size={18} />
          </div>
          <h3 className="card-title">Certified vs. Sworn vs. Notarized</h3>
        </div>
        <ul className="guide-list">
          <li>
            <strong>Certified translation:</strong> Accompanied by a signed statement from a qualified translator attesting accuracy and completeness.
          </li>
          <li>
            <strong>Sworn translation:</strong> Produced and stamped by a court-appointed or government-authorized translator (common in Europe & Latin America).
          </li>
          <li>
            <strong>Notarized translation:</strong> A notary witnesses the translator’s signature on the accuracy certificate — not the language quality itself.
          </li>
        </ul>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34 }}>
            <Stamp size={18} />
          </div>
          <h3 className="card-title">Apostille & Legalization Order</h3>
        </div>
        <p className="guide-body">
          For Hague Convention countries, always check whether the receiving office expects the apostille on the <strong>original public document first</strong>, and whether the apostille page itself must also be translated.
        </p>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34, background: 'var(--warning-soft)', color: 'var(--warning)' }}>
            <AlertTriangle size={18} />
          </div>
          <h3 className="card-title">Top Rejection Reasons</h3>
        </div>
        <ul className="guide-list">
          <li>Name spelling does not match the passport bio-data page.</li>
          <li>Missing reverse-side stamps, seals, or handwritten marginal notes.</li>
          <li>Ambiguous numeric dates (write “04 March 2026” instead of “04/03/26”).</li>
          <li>Certificate of Accuracy missing translator contact info or date.</li>
          <li>Summary or partial translation submitted when full-form is required.</li>
        </ul>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34, background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <CheckCircle2 size={18} />
          </div>
          <h3 className="card-title">Recommended Packet Order</h3>
        </div>
        <p className="guide-body">
          Present each document in a consistent sequence:
        </p>
        <ul className="guide-list">
          <li>1. Signed Certificate of Accuracy (on top)</li>
          <li>2. Completed translation mirroring the original layout</li>
          <li>3. Clear photocopy or scan of the source document (front & back)</li>
        </ul>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <BookOpen size={16} color="var(--text-muted)" />
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
            Requirements vary by authority and country. Always confirm specific rules with the receiving office before filing.
          </p>
        </div>
      </section>
    </>
  );
}
