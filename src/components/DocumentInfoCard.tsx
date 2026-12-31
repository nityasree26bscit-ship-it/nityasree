import { CheckCircle2, Clock, Info, Lightbulb } from 'lucide-react';
import { DocumentInfo } from '../data/documentInfo';

interface DocumentInfoCardProps {
  info: DocumentInfo;
}

export function DocumentInfoCard({ info }: DocumentInfoCardProps) {
  return (
    <section className="doc-info-card" aria-label="Document information">
      <div className="doc-info-header">
        <div className="doc-info-icon">
          <Info size={18} />
        </div>
        <div>
          <h3 className="doc-info-title">About {info.title}</h3>
          <p className="doc-info-sub">Purpose &amp; basic translation rules</p>
        </div>
      </div>

      <p className="doc-info-purpose">{info.purpose}</p>

      <div className="doc-info-tags" aria-label="Commonly used for">
        {info.usedFor.map((use) => (
          <span key={use} className="doc-info-tag">
            {use}
          </span>
        ))}
      </div>

      <div className="doc-info-req-block">
        <h4 className="doc-info-req-title">Basic Translation Requirements</h4>
        <ul className="doc-info-req-list">
          {info.requirements.map((req) => (
            <li key={req} className="doc-info-req-item">
              <CheckCircle2 size={14} className="doc-info-req-icon" />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="doc-info-meta-row">
        <Clock size={13} />
        <span>Typical turnaround: <strong>{info.estimatedTime}</strong></span>
      </div>

      <div className="doc-info-tip">
        <Lightbulb size={14} className="doc-info-tip-icon" />
        <span><strong>Tip:</strong> {info.tip}</span>
      </div>
    </section>
  );
}
