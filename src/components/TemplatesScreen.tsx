import { useState } from 'react';
import {
  ChevronRight,
  FileBadge2,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
} from 'lucide-react';
import { DocumentCategory, DocumentChecklist, DocumentTemplate } from '../types';
import {
  DOCUMENT_TEMPLATES,
  LANGUAGES,
  createChecklistFromTemplate,
} from '../data/templates';

interface TemplatesScreenProps {
  defaultTargetLanguage?: string;
  onCreateChecklist: (checklist: DocumentChecklist) => void;
}

function getCategoryIcon(category: DocumentCategory) {
  switch (category) {
    case 'Civil Records':
      return <FileBadge2 size={20} />;
    case 'Identity & Travel':
      return <FileCheck2 size={20} />;
    case 'Education':
      return <GraduationCap size={20} />;
    case 'Legal & Police':
      return <ShieldCheck size={20} />;
    case 'Medical':
      return <HeartPulse size={20} />;
    default:
      return <FileText size={20} />;
  }
}

export function TemplatesScreen({
  defaultTargetLanguage = 'English',
  onCreateChecklist,
}: TemplatesScreenProps) {
  const [selected, setSelected] = useState<DocumentTemplate | null>(null);
  const [title, setTitle] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('Tamil');
  const [targetLanguage, setTargetLanguage] = useState(
    LANGUAGES.includes(defaultTargetLanguage) ? defaultTargetLanguage : 'English'
  );
  const [authority, setAuthority] = useState('');
  const [dueDate, setDueDate] = useState('');

  const pickTemplate = (template: DocumentTemplate) => {
    setSelected(template);
    setTitle(template.title === 'Blank Custom Checklist' ? '' : template.title);
    setAuthority(template.authorityHint);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const checklist = createChecklistFromTemplate(selected, {
      title,
      sourceLanguage,
      targetLanguage,
      authority,
      dueDate,
    });
    onCreateChecklist(checklist);
  };

  if (selected) {
    return (
      <form className="card form-stack" onSubmit={handleSubmit}>
        <div className="section-header">
          <h2 className="section-title" style={{ fontSize: 16 }}>
            Configure Checklist
          </h2>
          <button
            type="button"
            className="text-link"
            onClick={() => setSelected(null)}
          >
            Change Template
          </button>
        </div>

        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>
          Based on <strong>{selected.title}</strong> ({selected.items.length} pre-built checks).
        </p>

        <div className="field">
          <label htmlFor="tpl-title">Packet name</label>
          <input
            id="tpl-title"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Birth Certificate — Embassy"
            required
          />
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor="tpl-src">Source language</label>
            <select
              id="tpl-src"
              className="select"
              value={sourceLanguage}
              onChange={(e) => setSourceLanguage(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="tpl-dst">Target language</label>
            <select
              id="tpl-dst"
              className="select"
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="tpl-auth">Receiving authority</label>
          <input
            id="tpl-auth"
            className="input"
            value={authority}
            onChange={(e) => setAuthority(e.target.value)}
            placeholder="e.g., Consulate, University, Court"
          />
        </div>

        <div className="field">
          <label htmlFor="tpl-due">Target submission date (optional)</label>
          <input
            id="tpl-due"
            className="input"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="btn-row" style={{ marginTop: 4 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSelected(null)}
          >
            Back
          </button>
          <button type="submit" className="btn btn-primary">
            Create Checklist
          </button>
        </div>
      </form>
    );
  }

  return (
    <>
      <div className="section-header">
        <h2 className="section-title" style={{ fontSize: 15 }}>
          Choose a Public Document Template
        </h2>
      </div>
      <p style={{ margin: '-8px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>
        Each template includes preparation, translation, certification, and submission steps.
      </p>

      <div className="list-stack">
        {DOCUMENT_TEMPLATES.map((template) => (
          <button
            key={template.id}
            type="button"
            className="card template-card"
            onClick={() => pickTemplate(template)}
          >
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="template-icon">
                {getCategoryIcon(template.category)}
              </div>
              <div>
                <h3 className="card-title">{template.title}</h3>
                <p className="card-meta" style={{ marginTop: 3 }}>
                  {template.subtitle}
                </p>
                <span className="pill pill-neutral" style={{ marginTop: 8 }}>
                  {template.items.length} checks · {template.category}
                </span>
              </div>
            </div>
            <ChevronRight size={18} color="var(--text-muted)" style={{ marginTop: 10, flexShrink: 0 }} />
          </button>
        ))}
      </div>
    </>
  );
}
